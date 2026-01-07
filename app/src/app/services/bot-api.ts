import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
  

})
export class BotApi {
  

  private http = inject(HttpClient);



  constructor() {}


  getAiResponse(message: string) {
    return this.http.post('http://localhost:3000/api/ragApp', { data: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero molestias aut reiciendis, earum perferendis voluptate inventore officia? Praesentium, facilis a quis necessitatibus esse commodi officiis tempora asperiores facere, omnis dolorum!", query: message  });
  }
}
