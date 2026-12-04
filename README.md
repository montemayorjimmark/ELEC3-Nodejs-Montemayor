# ELEC 3 - Node.js

**Name:** Jim Mark Montemayor  
**Section:** IV-BSIT C  
**Course:** ELEC 3 - Node.js

## Set 1

### N1: Project Setup and Package Management

[Activity folder](set1/n1-setup) contains the npm project with regular and development dependencies and a start script.

Run from the repository root:

```powershell
cd set1/n1-setup
npm install
npm start
```

Screenshot of the program output:

![N1 npm start output](set1/n1-setup/screenshots/n1_npm_start.png)

### N2: Modular Calculator

[Activity folder](set1/n2-calculator) — A calculator that uses separate modules for arithmetic and output formatting.

Run from the repository root:

```powershell
node set1/n2-calculator/index.js add 12 8
```

![N2 calculator results and expected errors](set1/n2-calculator/screenshots/n2_sample_run.png)

### N3: File Manager

[Activity folder](set1/n3-file-manager) contains a command line file manager that uses Node's built-in fs and path modules.

Run from the repository root:

```powershell
cd set1/n3-file-manager
node index.js create notes.txt "First line"
node index.js read notes.txt
node index.js update notes.txt "Second line"
node index.js list
```

To remove a file you no longer need, run `node index.js delete notes.txt`.

![N3 creating, updating, and reading files](set1/n3-file-manager/screenshots/n3_create_read_update.png)

![N3 deleting a temporary file and listing the remaining files](set1/n3-file-manager/screenshots/n3_delete_list.png)

## Set 2

### N4: Basic HTTP Server

[Activity folder](set2/n4-server) serves Home, About, and Contact pages, plus a 404 response for an unknown address.

Run from the repository root:

```powershell
node set2/n4-server/index.js
```

Open http://127.0.0.1:8000/ in a browser.

![N4 Home page at port 8000](set2/n4-server/screenshots/n4_home.png)

### N5: REST-style Student API

[Activity folder and endpoint guide](set2/n5-api) for listing, finding, adding, updating, and deleting sample students.

Run from the repository root:

```powershell
node set2/n5-api/index.js
```

Open http://127.0.0.1:8000/api/students to view the sample records.

![N5 student API returning all three sample students](set2/n5-api/screenshots/n5_sample_run.png)

### N6: Middleware and API Testing

[Activity folder](set2/n6-middleware) extends the N5 student API with middleware for request logging and JSON response headers.

Run from the repository root:

```powershell
node set2/n6-middleware/index.js
```

Use the [N5 endpoint guide](set2/n5-api/README.md) to send requests to http://127.0.0.1:8000. The server terminal logs the time, method, and URL of each request.

![N6 server terminal with the HTTP method, URL, and time of each request](set2/n6-middleware/screenshots/n6_logger.png)
