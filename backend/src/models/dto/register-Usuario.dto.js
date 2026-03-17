const {
  IsOptional,
  IsNumber,
  IsString,
  IsNotEmpty,
  IsEmail,
  Matches,
  MinLength,
} = require("class-validator");

export class RegisterUsuarioDto {
  @IsOptional()
  @IsNumber()
  id;

  @IsString({ message: "El nombre es obligatorio." })
  @IsNotEmpty()
  nombre;

  @IsEmail()
  @IsNotEmpty()
  email;

  @IsString()
  @Transform(({ value }) => value?.toUpperCase().trim())
  @Matches(/^([0-9]{8}[A-Z]|[XYZ][0-9]{7,8}[A-Z])$/i, {
    message: "El NIF/NIE debe tener un formato válido.",
  })
  @IsNotEmpty()
  nif_nie;

  @IsString()
  @MinLength(8, { message: "La contraseña debe tener al menos 8 caracteres." })
  @Matches(/((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/, {
    message: "La contraseña debe incluir mayúscula, minúscula y un número.",
  })
  @IsNotEmpty()
  password;
}

module.exports = { RegisterUsuarioDto };
