export default class Client {
  private password: string;
  private username: string;
  private secretKey: string;
  private walletsPrivateKeys: Array<string>;

  constructor(clientOptions: IClientOptions) {
    this.password = clientOptions.password;
    this.username = clientOptions.username;
    this.secretKey = clientOptions.secretKey
    this.walletsPrivateKeys = []
  }

}

export interface IClientOptions {
  password: string;
  username: string;
  secretKey: string;
  walletsPrivateKeys: Array<string>;
}

