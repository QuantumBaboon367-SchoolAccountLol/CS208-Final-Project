# CS208 Full Stack Final Project

# Set Up

To set up the database, run the `install_db.sh` script. This script will install
MariaDB and start the server running. You only need to run this script once per
Codespace.


```bash
./setup_scripts/install_db.sh
```

Use the following for questions that the script asks:

- Switch to unix_socket authentication [Y/n] n
- Change the root password? [Y/n] Y
  - Set the password to 12345
- Remove anonymous users? [Y/n] Y
- Disallow root login remotely? [Y/n] Y
- Remove test database and access to it? [Y/n] Y
- Reload privilege tables now? [Y/n] Y

Test to make sure the db is running:

```bash
sudo service mariadb status
```

You should see something similar to what is shown below.
```
* /usr/bin/mariadb-admin  Ver 10.0 Distrib 10.11.13-MariaDB, for debian-linux-gnu on x86_64
Copyright (c) 2000, 2018, Oracle, MariaDB Corporation Ab and others.

Server version          10.11.13-MariaDB-0ubuntu0.24.04.1
Protocol version        10
Connection              Localhost via UNIX socket
UNIX socket             /run/mysqld/mysqld.sock
Uptime:                 10 min 23 sec

Threads: 1  Questions: 90  Slow queries: 0  Opens: 33  Open tables: 26  Queries per second avg: 0.144
```

Create the initial tables:

```bash
sudo mysql -u root -p < ./setup_scripts/create_demo_table.sql
```

Refer to the create_demo_table.sql file for details about the table and its fields.


Check to make sure the tables were created correctly
```bash
mysql -u root -p -e 'show databases;'
```

```
Enter password:
+--------------------+
| Database           |
+--------------------+
| cs208demo          |
| information_schema |
| mysql              |
| performance_schema |
| sys                |
+--------------------+
```


# Node.js Setup

First, you will have to create a file called ".env" and fill it with the following contents:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=12345
DB_NAME=cs208demo
```

To get debugging, run the command below in a [debug terminal](https://code.visualstudio.com/docs/nodejs/nodejs-debugging#_javascript-debug-terminal) instead of a regular terminal.

Then, run the following commands to set up the project:

```bash
npm install
npm start
```


# Troubleshooting

## Database User and Password

If you are having issues connecting to the database, ensure that you have set
the correct user and password in the `db.js` file. If you have set up a
different user and password, you will need to update the' db.js' file
accordingly. If you have used all the setup scripts out of the box you should
not have to change anything.


## Make sure the Database is installed and Running

If you encounter issues with the database, you can check the status of the
MariaDB service using the command below. If the service is not running, you can
start it with `sudo service mariadb start`. If the mariadb service is not
installed, you can run the `install_db.sh` script again to reinstall it.

```bash
@shanep ➜ /workspaces/CS208-full-stack (master) $ sudo service mariadb status
 * /usr/bin/mariadb-admin  Ver 10.0 Distrib 10.11.13-MariaDB, for debian-linux-gnu on x86_64
Copyright (c) 2000, 2018, Oracle, MariaDB Corporation Ab and others.

Server version          10.11.13-MariaDB-0ubuntu0.24.04.1
Protocol version        10
Connection              Localhost via UNIX socket
UNIX socket             /run/mysqld/mysqld.sock
Uptime:                 10 min 23 sec

Threads: 1  Questions: 90  Slow queries: 0  Opens: 33  Open tables: 26  Queries per second avg: 0.144
```

## Check that the demo database is created

You can check if the demo database is created by running the following command
in the MariaDB shell if you don't see a `cs208demo` database listed in the
output of the command below, you can run the `create_demo_table.sql` script to
create it.

```bash
@shanep ➜ /workspaces/CS208-full-stack (master) $ mysql -u root -p -e 'show databases;'
Enter password:
+--------------------+
| Database           |
+--------------------+
| cs208demo          |
| demo               |
| information_schema |
| mysql              |
| performance_schema |
| sys                |
+--------------------+
```

## HELP! I have tried everything and it still doesn't work!

If you have tried everything and it still doesn't work you may have accidentally
changed something. It is very difficult to troubleshoot issues without knowing
what you have changed. The only option is to delete your Codespace and create a
new one. This will reset everything to the original state. You can do this by
clicking on the "Delete Codespace" button in the Codespaces dashboard.

Follow these steps to delete your Codespace:

1. Make sure you have committed all your changes and pushed them to GitHub.
2. Go to the [Codespaces dashboard](https://github.com/codespaces).
![Delete Codespace](codespaces-delete.png)
3. Find your Codespace in the list and click on the "Delete" button next to it.
4. Confirm the deletion.
5. Create a new Codespace from the same repository and try again!

# Error States & Edge Cases

## Server Error

In the event that the server / API is unreachable, a page gently asking the user to try again later is displayed with a button to return them to the homepage.

## Comment Edge Cases

If a user attempts to submit a comment with only whitespace, the page refreshes with an error message stating "Please enter both your name and your comment." This is the case for if there is only white space in both or just one of the fields.

If a user attempts to submit an extremely long input, they are prevented from doing so as the textbox only allows 500 characters to be entered.

If a user rapidly double-clicks the submit button, the comment is submitted as intended.

# Design Decisions

Throughout this project, I've tried to make sure to only use colors directly provided by the client's style guide or those closely adjacent to them.

I have used the specified font "Montserrat Regular" for all body text and the font "Georgia" for larger hero text, as while the guide does have the font "Italianno Regular" present, it states that this is only to be used in the company logo. 

I have also chosen to keep the content fairly minimal at this time, as there was much else to complete for this final project but also, in the context of this scenario, I would be provided more specifics on what content needs to be present through feedback from the client.

# Challenges & Learnings

I experienced a lot of challenge in attempting to navigate and write in the ".pug" file format. I have a good understanding of standard HTML, however the short handed-ness of how a pug file is formatted took me a while to wrap my mind around. Throughout this project I would attempt to add things to these files only to find that I had inadvertently made a drastic formatting error and spend far too much time trying to correct it. I used the class zyBooks textbook in addition to miscellaneous online resources to help me in my understanding.

Another, much simpler and yet much less obvious problem I faced, was that of making use of the ".env" file in getting my comment database to function. I had, foolishly and unknowing of the consequences of such action, originally created my .env file with the name "thing.env". It took much searching through the project and of various online resources to learn that the file simply needed to be called ".env".

# Citations

This project was largely created with the aid of ChatGPT, as is allowed and encouraged by the class syllabus. I have also used two free license stock images in the making of this project, both taken from the website [Pexels](https://www.pexels.com/).