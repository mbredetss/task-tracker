const fs = require('fs');

async function fetchToAPI(url, method, reqData) {
  const response = await fetch(url, {
    method: method,
    body: JSON.stringify(reqData),
  });

  const resData = await response.json();
  const { data, message, } = resData;

  if (data) {
    const writeTextStream = fs.createWriteStream('./output/taskList.json');
    writeTextStream.on('finish', () => {
      console.log('Task Writing on folder output/taskList.json');
    });
    writeTextStream.write(JSON.stringify(data, null, 2));
  } else {
    console.log(message);
  }
}

module.exports = { fetchToAPI };