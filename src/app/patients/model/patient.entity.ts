export class Patient {
  // propiedades principales
  gender!: string;
  email!: string;
  phone!: string;
  cell!: string;
  nat!: string;

  // nombre
  name!: {
    title: string;
    first: string;
    last: string;
  };

  // ubicación
  location!: {
    street: {
      number: number;
      name: string;
    };
    city: string;
    state: string;
    country: string;
    postcode: string | number;
    coordinates: {
      latitude: string;
      longitude: string;
    };
    timezone: {
      offset: string;
      description: string;
    };
  };

  // login
  login!: {
    uuid: string;
    username: string;
    password: string;
    salt: string;
    md5: string;
    sha1: string;
    sha256: string;
  };

  // fecha de nacimiento
  dob!: {
    date: string;
    age: number;
  };

  // fecha de registro
  registered!: {
    date: string;
    age: number;
  };

  // identificador
  id!: {
    name: string;
    value: string | null;
  };

  // fotos
  picture!: {
    large: string;
    medium: string;
    thumbnail: string;
  };

  // constructor opcional para inicializar desde un objeto
  constructor(data?: Partial<Patient>) {
    Object.assign(this, data);
  }
}
