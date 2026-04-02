const fs = require("fs");
const chalk = require("chalk");

const pasta = "./storage";
const arquivo = "./storage/aula05.txt";

const conteudo = `Aula 05 - Manipulação de arquivos com Node.js.

Arquivo criado com sucesso durante a atividade final.`;

fs.mkdir(pasta, { recursive: true }, (err) => {
  if (err) {
    console.log(chalk.red("Erro ao criar pasta"));
    return;
  }

  console.log(chalk.yellow("Pasta criada/verificada com sucesso"));

  fs.writeFile(arquivo, conteudo, (err) => {
    if (err) {
      console.log(chalk.red("Erro ao criar arquivo"));
      return;
    }

    console.log(chalk.green("Arquivo criado com sucesso"));

    fs.readFile(arquivo, "utf8", (err, data) => {
      if (err) {
        console.log(chalk.red("Erro ao ler arquivo"));
        return;
      }

      console.log(chalk.blue("\nConteúdo do arquivo:"));
      console.log(data);

      console.log(chalk.bgGreen.black("\nFinalizado com sucesso!"));
    });
  });
});