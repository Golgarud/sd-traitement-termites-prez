// Publishes the presentation to the VPS, at sd-termites.rozenkier.com, without Docker:
// 1. builds it here, then installs its production dependencies for the server (Linux x64, glibc)
//    next to the build, in .release/: the VPS only needs Node (/usr/local/bin/node, from nodejs.org);
// 2. uploads .release/ and deploy/sd-termites.service as one archive;
// 3. swaps the release in /opt/sd-termites and restarts the systemd service, which runs Node on
//    127.0.0.1:4332 behind Apache (deploy/apache.conf). If the new release does not answer within
//    15 s, the previous one is put back.
// The access token (.env) on the server is never touched, except the first time: .env is then
// copied from here, and the Apache site installed.
//   bun run deploy
//   SD_TERMITES_DEPLOY_HOST=<ssh host> bun run deploy     (default: ravnica-vps from ~/.ssh/config)
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const host = process.env.SD_TERMITES_DEPLOY_HOST ?? "ravnica-vps";
const name = "sd-termites";
const site = "sd-termites.rozenkier.com";
const port = 4332;
const target = `/opt/${name}`;
const staging = join(root, ".release");
// Relative on purpose: tar and scp read "C:" in a Windows path as a remote host
const archive = `${name}-release.tgz`;
const remoteArchive = `/tmp/${archive}`;

const run = (command, args, options = {}) => {
	console.log(`> ${command} ${args.join(" ")}`);
	const result = spawnSync(command, args, {
		cwd: root,
		stdio: "inherit",
		...options,
	});

	if (result.status !== 0) {
		console.error(`${command} failed`);
		process.exit(result.status ?? 1);
	}
};
const remote = (...lines) =>
	run("ssh", [host, ["set -e", ...lines].join(" && ")]);

run("bun", ["run", "build"]);

// The release: the build, its production dependencies for Linux and the service file
rmSync(staging, { recursive: true, force: true });
mkdirSync(staging);
cpSync(join(root, "dist"), join(staging, "dist"), { recursive: true });
for (const file of ["package.json", "bun.lock"])
	cpSync(join(root, file), join(staging, file));
cpSync(
	join(root, "deploy", `${name}.service`),
	join(staging, `${name}.service`),
);
run(
	"bun",
	[
		"install",
		"--production",
		"--frozen-lockfile",
		"--ignore-scripts",
		"--os=linux",
		"--cpu=x64",
		"--libc=glibc",
	],
	{
		cwd: staging,
	},
);
// Command shims, made for this machine and never used by the server
rmSync(join(staging, "node_modules", ".bin"), { recursive: true, force: true });
run("tar", ["-czf", archive, "-C", ".release", "."]);
run("scp", ["-q", archive, `${host}:${remoteArchive}`]);

// First time only: the token and the Apache site
const firstTime =
	spawnSync("ssh", [host, `test -f ${target}/.env`], { cwd: root }).status !==
	0;

if (firstTime) {
	run("scp", ["-q", ".env", `${host}:/tmp/${name}.env`]);
	run("scp", [
		"-q",
		join("deploy", "apache.conf"),
		`${host}:/tmp/${name}-apache.conf`,
	]);
	remote(
		`sudo mkdir -p ${target}`,
		`sudo install -m 600 -o root -g root /tmp/${name}.env ${target}/.env`,
		`rm /tmp/${name}.env`,
		`sudo install -m 644 /tmp/${name}-apache.conf /etc/apache2/sites-available/${site}.conf`,
		`rm /tmp/${name}-apache.conf`,
		`sudo a2ensite -q ${site}`,
		"sudo apache2ctl configtest",
		"sudo systemctl reload apache2",
	);
}

remote(
	`sudo rm -rf ${target}/release.new ${target}/release.old`,
	`sudo mkdir -p ${target}/release.new`,
	`sudo tar --no-same-owner -xzf ${remoteArchive} -C ${target}/release.new`,
	// Read-only for the service, which runs as its own throwaway user (DynamicUser)
	`sudo chmod -R u=rwX,go=rX ${target}/release.new`,
	`sudo install -m 644 ${target}/release.new/${name}.service /etc/systemd/system/${name}.service`,
	`sudo rm ${target}/release.new/${name}.service`,
	"sudo systemctl daemon-reload",
	`if [ -d ${target}/release ]; then sudo mv ${target}/release ${target}/release.old; fi`,
	`sudo mv ${target}/release.new ${target}/release`,
	`sudo systemctl enable --quiet ${name}`,
	`sudo systemctl restart ${name}`,
	// Up within 15 s, or back to the previous release
	`code=000; for i in $(seq 30); do code=$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:${port}/ || true); case $code in 2??|3??) break;; esac; sleep 0.5; done`,
	`case $code in 2??|3??) echo "${name} answers: HTTP $code"; sudo rm -rf ${target}/release.old;; *) sudo journalctl -u ${name} -n 30 --no-pager; if [ -d ${target}/release.old ]; then sudo rm -rf ${target}/release; sudo mv ${target}/release.old ${target}/release; sudo systemctl restart ${name}; echo "previous release restored"; fi; exit 1;; esac`,
	`rm -f ${remoteArchive}`,
);
rmSync(join(root, archive), { force: true });
rmSync(staging, { recursive: true, force: true });

console.log(
	`Published to ${host}:${target}${firstTime ? ` — once ${site} points here, run: ssh ${host} sudo certbot --apache -d ${site} --redirect` : ""}`,
);
