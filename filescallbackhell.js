const fs = require("fs"); // Import the built-in 'fs' module for file system operations

//call backhell - when we have multiple nested callbacks, it becomes difficult to read and maintain the code. This is often referred to as "callback hell" or "pyramid of doom". In the example below, we have three nested callbacks for reading files and one for writing a file, which can make the code hard to follow and debug.

// SUMMARY: This code demonstrates callback hell by reading three files sequentially in nested callbacks.
// Each file's contents (trimmed) determine the name of the next file to read.
// Finally, it writes all three trimmed data strings to a file named after the third file's content.
fs.readFile("./first.txt", "utf-8", (err, data1) => {
  if (err) {
    console.log(err);
  } else {
    console.log(`first block data: ${data1}`);
    console.log(JSON.stringify(data1));
    const data1String = data1.trim(); // Remove any leading or trailing whitespace from data1
    fs.readFile(`./${data1String}.txt`, "utf-8", (err, data2) => {
      if (err) {
        console.log(`second block err: ${err}`);
      } else {
        const data2String = data2.trim(); // Remove any leading or trailing whitespace from data2
        console.log(`second block data: ${data2}`);
        fs.readFile(`./${data2String}.txt`, "utf-8", (err, data3) => {
          if (err) {
            console.log(`third block err: ${err}`);
          } else {
            const data3String = data3.trim(); // Remove any leading or trailing whitespace from data3
            console.log(`third block data: ${data3}`);
            fs.writeFile(
              `./${data3String}.txt`,
              `${data1String}\n${data2String}\n${data3String}`,
              "utf-8",
              (err) => {
                if (err) {
                  console.log(`write file err: ${err}`);
                } else {
                  console.log("File written successfully");
                }
              },
            );
          }
        });
      }
    });
  }
});
