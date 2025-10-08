import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Produto } from './models/produto.model';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

  urlProduto: string = "http://localhost:8080/api/v1/Produtos"

  constructor(private readonly httpProduto: HttpProduto) {}

  listarClientes() {
     return this.httpProduto.get<any[]>(`${this.urlProduto}/listar`);
  }

  salvarCliente(produto: Produto) {
    return this.httpProduto.post<Produto>(
      `${this.urlProduto}/salvar-produto`,
      produto
    )
  }

  buscarClientePorId(id: string) {
    return this.httpProduto.get<Produto>(`${this.urlProduto}/buscar-cliente/${id}`);
  }

  atualizarCliente(id: string, cliente: Produto) {
    return this.httpProduto.put<Produto>(`${this.urlProduto}/atualizar-cliente/${id}`, cliente);
  }

  deleteCliente(id: string) {
    return this.httpProduto.delete(`${this.urlProduto}/deletar-cliente/${id}`);
  }
}
