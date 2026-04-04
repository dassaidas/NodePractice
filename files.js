const fs = require("fs"); // Import the 'fs' module to work with the file system

//synchronous way to read and write files or blocking way to read and write files
fs.readFileSync("./input.txt", "utf-8"); // Read the contents of 'input.txt' synchronously and specify the encoding as 'utf-8'
// The above line reads the file and returns its contents as a string. However, since we are not storing the result in a variable, it will not be used in the code. If you want to use the contents of the file, you can assign it to a variable like this:
const fileContents = fs.readFileSync("./input.txt", "utf-8");
console.log(fileContents); // Print the contents of the file to the console

const text = "Hello world"; // Define a string variable 'text' with the value "Hello world"
fs.writeFileSync("./output.txt", text); // Write the value of 'text' to a file named 'output.txt' synchronously
// The above line creates a new file named 'output.txt' (or overwrites it if it already exists) and writes the string "Hello world" into it.

const text2 = `hello ${fileContents} abc ${text} \n ${Date.now()}`; // Define a string variable 'text2' that includes the contents of 'fileContents', the value of 'text', and the current timestamp using template literals
fs.writeFileSync("./output2.txt", text2); // Write the value of 'text2' to a file named 'output2.txt' synchronously
// The above line creates a new file named 'output2.txt' (or overwrites it if it already exists) and writes the string "hello [contents of input.txt] abc Hello world" into it, where [contents of input.txt] is the actual content read from 'input.txt'.

//non-blocking, asynchronous way to read and write files
fs.readFile("./input.txt", "utf-8", (err, data) => {
  if (err) {
    console.log(err);
  } else {
    console.log(`input date${data}`);
  }
});
console.log(
  "This will be printed before the file contents because readFile is asynchronous",
); // This line will be executed before the contents of 'input.txt' are printed, demonstrating the non-blocking nature of 'fs.readFile'

//call backhell
fs.readFile("./first.txt", "utf-8", (err, data1) => {
  if (err) {
    console.log(err);
  } else {
    console.log(`first block data: ${data1}`);

    fs.readFile(`./second.txt`, "utf-8", (err, data2) => {
      if (err) {
        console.log(`second block err: ${err}`);
      } else {
        console.log(`second block data: ${data2}`);
        fs.readFile(`./third.txt`, "utf-8", (err, data3) => {
          if (err) {
            console.log(`third block err: ${err}`);
          } else {
            console.log(`third block data: ${data3}`);
            fs.writeFile(
              `./final.txt`,
              `${data1}\n${data2}\n${data3}`,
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
