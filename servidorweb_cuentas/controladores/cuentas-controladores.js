const cuentas = [
  {
    "_id": "68f863f0196d296c9e219f27",
    "isActive": true,
    "picture": "https://thumbs.dreamstime.com/z/dibujo-de-dibujos-mujeres-estilo-plano-m%C3%ADnimo-caricatura-ilustraci%C3%B3n-m%C3%ADnima-281311070.jpg?ct=jpeg",
    "balance": "$25223",
    "client": "Katie Woodard",
    "gender": "female"
  },
  {
    "_id": "68f863f0196d296c9e219f28",
    "isActive": false,
    "picture": "https://st4.depositphotos.com/5934840/23454/v/450/depositphotos_234542254-stock-illustration-man-profile-smiling-cartoon-vector.jpg",
    "balance": "$10200",
    "client": "Raul Polanco",
    "gender": "male"
  },
  {
    "_id": "68f863f0196d296c9e219f29",
    "isActive": true,
    "picture": "https://media.istockphoto.com/id/1500341034/es/vector/dibujo-animado-de-mujer-estilo-plano-de-dise%C3%B1o-minimalista.jpg?s=1024x1024&w=is&k=20&c=THrOGZp0qMk0ZbsKD333tPVZtI8Q3qVnLsPigkOZewE=",
    "balance": "$4300",
    "client": "Elizabeth Vasquez",
    "gender": "female"
  },
  {
    "_id": "68f863f0196d296c9e219f30",
    "isActive": true,
    "picture": "https://st4.depositphotos.com/5934840/23454/v/1600/depositphotos_234542272-stock-illustration-man-profile-beard-cartoon-vector.jpg",
    "balance": "$8900",
    "client": "Carlos Lopez",
    "gender": "male"
  },
  {
    "_id": "68f863f0196d296c9e219f31",
    "isActive": false,
    "picture": "https://media.istockphoto.com/id/1500341035/es/vector/dibujo-animado-de-mujer-estilo-plano-de-dise%C3%B1o-minimalista.jpg?s=1024x1024&w=is&k=20&c=WVFlqHqQ95gWjDSvGlloqCTlLGjzC678UJzJPrPtgvE=",
    "balance": "$538",
    "client": "Laura Perez",
    "gender": "female"
  },
  {
    "_id": "68f863f0196d296c9e219f32",
    "isActive": true,
    "picture": "https://st4.depositphotos.com/1007566/24393/v/1600/depositphotos_243937854-stock-illustration-young-man-christmas-sweater-vector.jpg",
    "balance": "$2160000",
    "client": "Miguel Poma",
    "gender": "male"
  },
  {
    "_id": "68f863f0196d296c9e219f33",
    "isActive": false,
    "picture": "https://media.istockphoto.com/id/1500341026/es/vector/dibujo-animado-de-mujer-estilo-plano-de-dise%C3%B1o-minimalista.jpg?s=1024x1024&w=is&k=20&c=0g201J5q4bARVKUNLJ2hSemwsd5fJoeU9VQXj8Rs8Xo=",
    "balance": "$14800",
    "client": "Paola Guirola",
    "gender": "female"
  }
];

// Lista todas las cuentas
const listarCuentas = (req, res) => {
  res.json({
    count: cuentas.length,
    data: cuentas
  });
};

// Buscar cuenta por ID
const obtenerCuentaPorId = (req, res) => {
  const { id } = req.params;
  const cuenta = cuentas.find(c => c._id === id);

  if (cuenta) {
    res.json({ finded: true, account: cuenta });
  } else {
    res.json({ finded: false });
  }
};

// Buscar cuenta por parametro de consulta
const buscarCuenta = (req, res) => {
  const { queryParam } = req.query;

  if (!queryParam) {
    return res.status(400).json({ message: "Debe enviar el parámetro queryParam" });
  }

  // Puede coincidir con id, nombre o genero
  const resultados = cuentas.filter(c =>
    c._id === queryParam ||
    c.client.toLowerCase().includes(queryParam.toLowerCase()) ||
    c.gender.toLowerCase() === queryParam.toLowerCase()
  );

  if (resultados.length === 0) {
    return res.json({ finded: false });
  }

  if (resultados.length === 1) {
    return res.json({ finded: true, account: resultados[0] });
  }

  res.json({ finded: true, data: resultados });
};

// Calcular el total de balance de cuentas activas
const obtenerBalanceTotal = (req, res) => {
  // Filtrar solo las cuentas activas
  const cuentasActivas = cuentas.filter(c => c.isActive === true);

  if (cuentasActivas.length === 0) {
    return res.json({
      status: false,
      accountBalance: 0
    });
  }

  // Sumar los balances (quitando el simbolo $)
  const totalBalance = cuentasActivas.reduce((acum, cuenta) => {
    const valor = Number(cuenta.balance.replace("$", ""));
    return acum + valor;
  }, 0);

  res.json({
    status: true,
    accountBalance: totalBalance
  });
};

module.exports = {
  listarCuentas,
  obtenerCuentaPorId,
  buscarCuenta,
  obtenerBalanceTotal
};

