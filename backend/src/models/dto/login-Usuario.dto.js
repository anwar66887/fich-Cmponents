const { IsEmail, IsNotEmpty } = require("class-validator");

export class LoginUsuarioDto {
  @IsEmail()
  @IsNotEmpty()
  email;

  @IsNotEmpty()
  password;
}

module.exports = { LoginUsuarioDto };
