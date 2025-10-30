const { fetchToAPI } = require('./utils');

const url = 'http://localhost:1929/tasks';
const method = process.argv[2];
const id = process.argv[3];
const newTask = process.argv[4];

switch (method) {
case 'add':
  const task = process.argv[3];

  fetchToAPI(url, 'POST', { description: task });
  break;

case 'update':
  fetchToAPI(`${url}?id=${id}`, 'PUT', { description: newTask, });
  break;

case 'delete':
  fetchToAPI(`${url}?id=${id}`, 'DELETE');
  break;

case 'mark-in-progress':
  fetchToAPI(`${url}?id=${id}`, 'PUT', { status: 'in-progress', });
  break;

case 'mark-done':
  fetchToAPI(`${url}?id=${id}`, 'PUT', { status: 'done', });
  break;

case 'list':
  const status = process.argv[3];
  if (status) {
    fetchToAPI(`${url}?status=${status}`);
  } else {
    fetchToAPI(url);
  }
  break;
}