import { HttpProduto } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Produto } from './models/produto.model';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

  urlProduto: string = "http://localhost:8080/api/v1/Produtos"

  constructor(private readonly httpProduto: HttpProduto) {}

  listarProdutos() {
     return this.httpProduto.get<any[]>(`${this.urlProduto}/listar`);
  }

  salvarProduto(produto: Produto) {
    return this.httpProduto.post<Produto>(
      `${this.urlProduto}/salvar-produto`,
      produto
    )
  }

  buscarProdutoPorId(id: string) {
    return this.httpProduto.get<Produto>(`${this.urlProduto}/buscar-produto/${id}`);
  }

  atualizarProduto(id: string, produto: Produto) {
    return this.httpProduto.put<Produto>(`${this.urlProduto}/atualizar-produto/${id}`, produto);
  }

  deleteProduto(id: string) {
    return this.httpProduto.delete(`${this.urlProduto}/deletar-produto/${id}`);
  }
}
