module.exports = {
	apps: [
		{
			name: 'my-app',
			script: 'dist/main.js',
			instances: 'max',
			exec_mode: 'cluster',
			watch: false,
			max_restarts: 10,
			restart_delay: 3000,
			env_file: '.env',
		},
	],
}
