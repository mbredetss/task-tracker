const http = require('http');
const url = require('url');
const tasks = require('./taskList');

const server = http.createServer((req, res) => {
  const urlRequest = url.parse(req.url, true);
  const method = req.method;
  const parameter = urlRequest.query;
  const pathName = urlRequest.pathname;

  res.setHeader('Content-Type', 'application/json');

  switch (pathName) {
  case '/tasks':
    if (method === 'GET') {
      const { status } = parameter;
      if (!status) {
        res.statusCode = 200;
        res.end(JSON.stringify({
          status: 'success',
          data: tasks,
        }));
      } else {
        const filterTasks = tasks.filter((task) => task.status == status);

        res.statusCode = 200;
        res.end(JSON.stringify({
          status: 'success',
          data: filterTasks,
        }));
      }
    } else if (method === 'POST') {
      let body = '';

      req.on('data', (chunk) => {
        body += chunk.toString();
      });

      req.on('end', () => {
        const data = JSON.parse(body);

        const { description } = data;

        if (!description) {
          res.statusCode = 400;
          res.end(JSON.stringify({
            status: 'fail',
            message: 'Task description is required'
          }));
        } else {
          const id = tasks.length == 0 ? 1 : tasks.length + 1;
          const createdAt = new Date().toISOString();
          const updatedAt = createdAt;
          const status = 'todo';

          tasks.push({
            id,
            description,
            status,
            createdAt,
            updatedAt,
          });

          res.statusCode = 201;
          res.statusCode = 201;
          res.end(JSON.stringify({
            status: 'success',
            message: 'Task added successfully',
          }));
        }
      });
    } else if (method === 'PUT') {
      let body = '';

      req.on('data', (chunk) => {
        body += chunk.toString();
      });

      req.on('end', () => {
        const data = JSON.parse(body);
        const { description, status } = data;
        const { id } = parameter;

        if (!id) {
          res.statusCode = 400;
          res.end(JSON.stringify({
            status: 'fail',
            message: 'ID data is required!'
          }));
        } else {
          const index = tasks.findIndex((task) => task.id == id);

          if (index === -1) {
            res.statusCode = 400;
            res.end(JSON.stringify({
              status: 'fail',
              message: 'ID not found!'
            }));
          } else {
            const newDescription = description ? description : tasks[index].description;
            const newStatus = status ? status : tasks[index].status;
            const updatedAt = new Date().toISOString();

            tasks[index] = {
              ...tasks[index],
              description: newDescription,
              status: newStatus,
              updatedAt,
            };
            tasks[index] = {
              ...tasks[index],
              description: newDescription,
              status: newStatus,
              updatedAt,
            };

            res.statusCode = 200;
            res.end(JSON.stringify({
              status: 'success',
              message: 'Task updated successfully!',
            }));
          }
        }
      });
    } else if (method === 'DELETE') {
      const { id } = parameter;

      if (!id) {
        res.statusCode = 400;
        res.end(JSON.stringify({
          status: 'fail',
          message: 'Data id diperlukan!'
        }));
      } else {
        const index = tasks.findIndex((task) => task.id == id);

        if (index === -1) {
          res.statusCode = 400;
          res.end(JSON.stringify({
            status: 'fail',
            message: 'ID not found!',
          }));
        } else {
          tasks.splice(index, 1);

          res.statusCode = 200;
          res.end(JSON.stringify({
            status: 'success',
            message: 'Task deleted successfully!'
          }));
        }
      }
    }
    break;

    default:
      res.statusCode = 404;
      res.end(JSON.stringify({
        status: 'fail', 
        message: 'Not Found'
      }));
      break;
  }
});

const PORT = 1929;

server.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});