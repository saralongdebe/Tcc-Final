
const mongoose = require('mongoose');

async function conectarBancoDados() {
  try {
   
    await mongoose.connect("mongodb+srv://sarameirabg029_db_user:aluno@tcc.isaqvph.mongodb.net/");

    console.log('MongoDB conectado com sucesso!');
    console.log('Banco de dados:', mongoose.connection.name);

  } catch (error) {
    console.error('Erro ao conectar ao MongoDB:', error.message);
    throw error;
  }
}

module.exports = conectarBancoDados;




