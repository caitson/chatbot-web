export class Environment {
  private static URLS = {
      'TEST': 'http://localhost:3333/api/v1/sdc',
      'DEV': 'http://localhost:3333/',
      'PROD': 'http://localhost:3333/api/v1/sdc'
  };

  private static readonly  TYPE: 'PROD' | 'TEST' | 'DEV' = 'DEV';
  static get URL () {
      return this.URLS[this.TYPE];
  }

  static readonly TOKEN: string = 'd0122a66-18a3-432d-b63f-4772b190dd72';
  static readonly KEY: string = 'Maria';
  static readonly PROTECT_ROUTES: boolean = false;

}
