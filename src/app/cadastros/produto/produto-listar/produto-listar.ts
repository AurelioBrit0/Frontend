import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ProdutoService } from '../produto-service';
import { TableModule } from 'primeng/table';
import { Produto } from '../models/produto.model';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { CardModule } from 'primeng/card';
import { RouterLink } from '@angular/router';
import { MessageService } from 'primeng/api';
import { Toast } from 'primeng/toast';

@Component({
  selector: 'app-produto-listar',
  imports: [TableModule,
    ButtonModule,
    TooltipModule,
    CardModule,
    RouterLink,
    Toast
  ],
  standalone: true,
  providers: [],
  templateUrl: './produto-listar.html',
  styleUrl: './produto-listar.scss'
})
export class ProdutoListar implements OnInit {

  produtos: any[] = [];

  constructor(
    private readonly produtoService: ProdutoService,
  private readonly detectorMudancas: ChangeDetectorRef,
private readonly messageService: MessageService) {}


  ngOnInit(): void {
   this.listarProdutos();
  }

  listarProdutos(): void {
    this.produtoService.listarProdutos().subscribe({
    next: (listaProdutos: any[]) => {
      this.produtos = listaProdutos;
      console.log(this.produtos);
      this.detectorMudancas.detectChanges();
    },
    error: error => {
      console.log("Erro ao buscar produtos");
      console.log(error);
    }
   });
  }

  deletarProduto(id: string) {
    this.produtoService.deleteProduto(id).subscribe({
      next: (_) => {
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Produto deletado com sucesso!' });
        this.listarProdutos();
      },
      error: (erro) => {
        this.messageService.add({ severity: 'error', summary: 'Erro', detail: 'Erro ao deletar produto!' });
      }
    })
  }
}
