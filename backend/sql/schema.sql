-- Crear base de datos (ejecutar si no existe)
-- CREATE DATABASE expedientesdb;
-- GO
USE [expedientesdb];
GO

IF OBJECT_ID('usuarios', 'U') IS NULL
CREATE TABLE usuarios (
  id INT IDENTITY(1,1) PRIMARY KEY,
  nombre NVARCHAR(100) NOT NULL,
  correo NVARCHAR(150) NOT NULL UNIQUE,
  password_hash NVARCHAR(200) NOT NULL,
  rol NVARCHAR(20) NOT NULL CHECK (rol IN ('tecnico', 'coordinador')),
  activo BIT NOT NULL DEFAULT 1,
  creado_en DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);
GO

IF OBJECT_ID('expedientes', 'U') IS NULL
CREATE TABLE expedientes (
  id INT IDENTITY(1,1) PRIMARY KEY,
  codigo NVARCHAR(50) NOT NULL UNIQUE,
  descripcion NVARCHAR(500) NOT NULL,
  estado NVARCHAR(20) NOT NULL DEFAULT 'pendiente' CHECK (estado IN ('pendiente','aprobado','rechazado')),
  estado_justificacion NVARCHAR(300) NULL,
  estado_fecha DATETIME2 NULL,
  tecnico_id INT NOT NULL FOREIGN KEY REFERENCES usuarios(id),
  activo BIT NOT NULL DEFAULT 1,
  creado_en DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);
GO

IF OBJECT_ID('indicios', 'U') IS NULL
CREATE TABLE indicios (
  id INT IDENTITY(1,1) PRIMARY KEY,
  descripcion NVARCHAR(300) NOT NULL,
  peso DECIMAL(10,2) NOT NULL DEFAULT 0,
  color NVARCHAR(50) NULL,
  tamano NVARCHAR(50) NULL,
  expediente_id INT NOT NULL FOREIGN KEY REFERENCES expedientes(id),
  activo BIT NOT NULL DEFAULT 1,
  creado_en DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);
GO

CREATE INDEX IF NOT EXISTS IX_indicios_expediente ON indicios(expediente_id);
GO
