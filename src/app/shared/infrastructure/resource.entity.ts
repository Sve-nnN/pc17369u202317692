export class Resource {
    id: number
    description: string
    url: string
    types: string[]
    topics: string[]
    levels: string[]
    constructor(){
      this.id = 0;
      this.description = '';
      this.url = '';
      this.types = [];
      this.topics = [];
      this.levels = [];
    }
}