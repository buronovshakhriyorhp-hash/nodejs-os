import os from 'os';
import fs from 'fs';
import path from 'path';
const tempDir = os.tmpdir();

const filePath = path.join(tempDir, 'hello.txt');

const content = "Salom, Node.js!";

fs.writeFile(filePath, content, (err) => {
    if (err) {
        console.error("Faylni yaratishda xatolik yuz berdi:", err);
        return;
    }
    
    console.log(`Fayl muvaffaqiyatli yaratildi!`);
    console.log(`Manzil: ${filePath}`);
    console.log(`Ichidagi matn: ${content}`);
});