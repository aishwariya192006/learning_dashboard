import bcrypt from 'bcryptjs';

const testBcrypt = async () => {
  const password = 'password123';
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  console.log('Hash:', hash);
  
  const match = await bcrypt.compare(password, hash);
  console.log('Match:', match);
  
  const mismatch = await bcrypt.compare('wrongpassword', hash);
  console.log('Mismatch:', mismatch);
};

testBcrypt();
