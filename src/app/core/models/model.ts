export interface SystemModel {
  id: number,
  label: string,
  system: string,
  etat: boolean
}

export interface PlatformModel {
  id: number,
  label: string,
  value: string,
  etat: boolean
}

export interface TypePublic {
  id: number,
  label: string,
  selected: boolean,
  etat: boolean,
  icon: string
}

export interface Categorie {
  id: number,
  label: string,
  value: string,
  selected: boolean,
  niveau: string,
  link: string,
  etat: boolean,
  weight: number,
  description: string,
  isDropDownMenu: boolean,
  subImtem: SubImtemModel[];
}

export interface SubImtemModel {
  icon: string;
  label: string;
  link: string;
  enabled: boolean;
}

export interface Country {
  name: string;
  twoLetterCode: string;
  threeLetterCode: string;
  countryCode: string;
}

export interface Banner {
  id: number;
  title_primary: string;
  title_secundary: string;
  subtitle: string;
  image: string;
  etat: boolean;
  bgcolor: string;
}

export interface TypeScreenShot {
  description: string,
  designation: string,
  extension: string,
  id: number
}

export interface Screens {
    etat: boolean,
    icone: string,
    id: number,
    subtitle: string,
    titre: string,
    typeScreenShot: TypeScreenShot
}

export interface Filiale {
  id: 33,
  description: string,
  img: string,
  lien: string,
  name: string
}

export interface Produit {
  id: number;
  label: string;
  grupo: string;
  title: string;
  type: string;
  data: string,
  platform: string;
  published: boolean;
  categorie: string,
  description: string;
  avis: number,
  Telechargements: string;
  filiale: Filiale,
  ratings: Ratings [],
  thumbnail: string,
  screens: any [];
  notes: [];
  detailVersion: DetailVersion
  auteurs: UserModel []
}

export interface Nature {
  id: number,
  description: string,
  designation: string
}

export interface Ratings {
  id: number,
  star: string,
  data: string,
  commentaire: Commentaire,
  utilisateur: UserModel
}

export interface Version {
  id: number,
  name: string
  description: string
}

export interface MenuItemModel {
  icon: string;
  label: string;
  routing: string;
  enabled: boolean;
  subItem: any[];
}

export interface Detailversion {
    codesource: string,
    compatibilite: string,
    doccumentation: string;
    endDate: string,
    id: 33,
    startDate: string,
    telechargement: Telechargement [],
    url: string,
    version: Version
}

export interface Telechargement {
    id: number,
    startDate: string,
    total: number
}

export interface Resonse {
    id: number,
    nome: string,
    response: string
}

export interface Commentaire {
    id: number,
    star: number,
    data: number,
    commentaire: string,
    response: Resonse []
}

export interface DetailVersion {
    id: number,
    codesource: string,
    compatibilite: string,
    doccumentation: string,
    telechargement: Telechargement,
    url: string,
    version: Version
}

export interface Common {
    id: number;
    label: string;
    selected: boolean,
    categorie: string;
    description: string,
    datePub: string,
    version: string,
    type: string,
    docInfo: any,
    tag: []
}

export interface BannerModel {
  id: number,
  url: string,
  titre: string,
  subtitle: string,
  etat: boolean,
  descrition: string
}

export interface UserModel {
	id: number
	firstName: string;
	lastName: string;
  username: string;
  email: string;
  filiale: string;
	adress: string;
	phoneNumber: string;
	type: string;
	isPermanent: string;
	enabled: boolean;
	password: string;
  role: Role;
	token: string;
  img: string;
}

export interface TypeProduit {
  id: number;
  label: string;
  selected: boolean
  etat: boolean;
  icon: string;
}

export enum Role {
  User = 'User',
  Admin = 'Admin'
}

export interface QRCodeResponse {
  error: boolean;
  message: string;
  key: string;
  qrcode: {
    url: string;
  };
  webhook: {
    enabled: boolean;
    webhookUrl: string | null;
  };
  browser: {
    platform: string;
    browser: string;
    version: string;
  };
}

export interface QRCodeState {
  isLoading: boolean;
  qrCodeUrl?: string;
  error?: boolean;
}

export interface QRCodeBase64Response {
  isLoading: true,
  error: boolean;
  message: string;
  qrcode: string;
}


export interface SessionResponse {
  error: boolean,
  message: string,
  data: DataModel[]
}

interface DataModel {
  instance_key: string,
  webhookUrl: string,
  user: any
}


// export interface Instance {
//   id: number;
//   name: string;
//   type?: string;
//   vinculated?: boolean;
//   vinculatedDate?: Date;
//   createdAt?: Date;
// }

export interface Instance {
  data: DataInst[],
  error: boolean,
  message: string,

}

export interface DataInst {
  instance_key?: string;
  phone_connected?: boolean;
  user: User;
}

interface User {
  id?: string;
}


