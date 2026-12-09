// Publishes the site to the VPS, at sd-termites.rozenkier.com: builds it here, uploads the build with
// deploy/Dockerfile and deploy/compose.yml as one archive, then rebuilds and restarts the container
// in /opt/sd-termites. The access token (.env) on the server is never touched, except the first time:
// .env is then copied from here, and the Apache site installed.
//   bun run deploy
//   SD_TERMITES_DEPLOY_HOST=<ssh host> bun run deploy     (default: ravnica-vps from ~/.ssh/config)
import { spawnSync } from "node:child_process";
import { rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const host = process.env.SD_TERMITES_DEPLOY_HOST ?? "ravnica-vps";
const target = "/opt/sd-termites";
const site = "sd-termites.rozenkier.com";
// Relative on purpose: tar and scp read "C:" in a Windows path as a remote host
const archive = "sd-termites-release.tgz";
const remoteArchive = "/tmp/sd-termites-release.tgz";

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
run("tar", [
	"-czf",
	archive,
	"dist",
	"package.json",
	"bun.lock",
	"-C",
	"deploy",
	"Dockerfile",
	"compose.yml",
]);
run("scp", ["-q", archive, `${host}:${remoteArchive}`]);

// First time only: the token and the Apache site
const firstTime =
	spawnSync("ssh", [host, `test -f ${target}/.env`], { cwd: root }).status !==
	0;

if (firstTime) {
	run("scp", ["-q", ".env", `${host}:/tmp/sd-termites.env`]);
	run("scp", [
		"-q",
		join("deploy", "apache.conf"),
		`${host}:/tmp/sd-termites-apache.conf`,
	]);
	remote(
		`sudo mkdir -p ${target}`,
		`sudo install -m 600 -o root -g root /tmp/sd-termites.env ${target}/.env`,
		"rm /tmp/sd-termites.env",
		`sudo install -m 644 /tmp/sd-termites-apache.conf /etc/apache2/sites-available/${site}.conf`,
		"rm /tmp/sd-termites-apache.conf",
		`sudo a2ensite -q ${site}`,
		"sudo apache2ctl configtest",
		"sudo systemctl reload apache2",
	);
}

remote(
	`sudo rm -rf ${target}/release.new`,
	`sudo mkdir -p ${target}/release.new`,
	`sudo tar --no-same-owner -xzf ${remoteArchive} -C ${target}/release.new`,
	`sudo mv ${target}/release.new/compose.yml ${target}/compose.yml`,
	`sudo rm -rf ${target}/release`,
	`sudo mv ${target}/release.new ${target}/release`,
	`cd ${target}`,
	"sudo docker compose up -d --build --remove-orphans",
	// Only this site's superseded images, never anyone else's
	'sudo docker image prune -f --filter "label=app=sd-termites"',
	`rm -f ${remoteArchive}`,
);
rmSync(join(root, archive), { force: true });

console.log(
	`Published to ${host}:${target}${firstTime ? ` — once ${site} points here, run: ssh ${host} sudo certbot --apache -d ${site} --redirect` : ""}`,
);
