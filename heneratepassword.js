function generatepassword (lenght = 8){
const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
let password = '';
for (let i = 0; i < lenght; i++)
{
    password += chars.charAt(Math.floor(Math.random() * chars.length))
    return password;
}
}