<?php

namespace Deployer;
require 'recipe/common.php';

$isWindow = strtoupper(substr(PHP_OS, 0, 3)) === 'WIN';

// On importe les données des sites depuis le fichier yaml
inventory(__DIR__ . '/key/sites.yml');

// COMMON SETTINGS
set('application', '~/www/26MOU001_WEBAPP'); // Project name
set('repository', 'git@github.com.26MOU001_WEBAPP:spininteractive/26MOU001_WEBAPP.git'); // Project repository
set('git_tty', !$isWindow); // [Optional] Allocate tty for git clone. Default value is false. Never work on windows
set('ssh_multiplexing', !$isWindow); // [Optional] Default value is false. Never work on windows
set('shared_files', ['.env', './public/robots.txt']); // Shared files/dirs between deploys
set('shared_dirs', []);
set('allow_anonymous_stats', false);
set('keep_releases', 2);
set('isWindow', $isWindow);

// On ajoute le stage local pour pouvoir dump la bdd locale
host('local')
    ->stage('local');

host('test')
    ->hostname('ssh-mouvenfants-test.alwaysdata.net')
    ->user('mouvenfants-test')
    ->stage('test')
    ->set('branch', 'test')
    ->identityFile('key/test/test.key')
    ->set('deploy_path', '/home/mouvenfants-test/www/26MOU001_WEBAPP');

host('preprod')
    ->hostname('ssh-mouvenfants-preprod.alwaysdata.net')
    ->user('mouvenfants-preprod')
    ->stage('preprod')
    ->set('branch', 'preprod')
    ->identityFile('key/preprod/preprod.key')
    ->set('deploy_path', '/home/mouvenfants-preprod/www/26MOU001_WEBAPP');

host('prod')
    ->hostname('ssh-mouvenfants-prod.alwaysdata.net')
    ->user('mouvenfants-prod')
    ->stage('prod')
    ->set('branch', 'main')
    ->identityFile('key/prod/prod.key')
    ->set('deploy_path', '/home/mouvenfants-prod/www/26MOU001_WEBAPP');


// Tâches
/**
 * Permet d'installer les Node Modules
 */
task('spin:npm_install', function () {
  run('cd {{release_path}} && npm install');
});

/**
 * Permet de lancer le build des assets
 */
task('spin:npm_run_build', function () {
  run('cd {{release_path}} && npm run build');
});

/**
 * Permet de redémarrer le serveur Alwaysdata
 */
task('alwaysdata:restart', function () {
  writeln(shell_exec('curl -X POST --basic --user "' . get('apiKey') . ' account=' . get('account') . ':" https://api.alwaysdata.com/v1/site/' . get('siteId') . '/restart/'));
});

/**
 * Permet d'ouvrir le site dans un nouvel onglet
 */
task('alwaysdata:open', function () {
  if (!get('isWindow')) shell_exec('open ' . get('url'));
});

// Deployment
desc('Deploy your project');
task('deploy', [
  'deploy:prepare',
  'deploy:lock',
  'deploy:release',
  'deploy:update_code',
  'deploy:shared',
  'deploy:writable',
  'deploy:clear_paths',
  'deploy:symlink',
  'spin:npm_install',
  'spin:npm_run_build',
  'deploy:unlock',
  'alwaysdata:restart',
  'cleanup',
  'success'
]);

after('alwaysdata:restart', 'alwaysdata:open');

// [Optional] if deploy fails automatically unlock.
after('deploy:failed', 'deploy:unlock');