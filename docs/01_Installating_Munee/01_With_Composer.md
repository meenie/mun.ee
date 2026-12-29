## Step 1: Update an existing Munee installation

Munee is abandoned. Version 1.7.2 is a maintenance patch for existing projects.
It requires the fixed CSS parser and replaces the unavailable CoffeeScript package.

If your project pins an older version, adjust its [Composer](https://getcomposer.org/download/)
requirement to allow the patch.

```json
{
    "require": {
        "meenie/munee": "~1.7.2"
    }
}
```

```bash
composer update meenie/munee --with-dependencies
```

Review the lockfile and test the application before deploying. Make sure the
server can write to `vendor/meenie/munee/cache`.

______

<h2 id="step-2">Step 2: Use Munee in your library</h2>

Create a file called `munee.php` that is web accessible and paste in the following

```php
<?php
// Include the composer autoload file
require 'vendor/autoload.php';
// Echo out the response
echo \Munee\Dispatcher::run(new \Munee\Request());
```

**Note:** Update the correct path to the `autoload.php` file.
______

## Step 3: Create A RewriteRule rule - [Optional](/Tips_&_Tricks#no-htaccess)

Open the `.htaccess` file in your webroot and paste in the following:

```bash
#### Munee .htaccess Code Start ####
RewriteRule ^(.*\.(?:css|less|scss|js|coffee|jpg|png|gif|jpeg))$ munee.php?files=/$1 [L,QSA,NC]
#### Munee .htaccess Code End ####
```