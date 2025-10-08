import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Card } from "primeng/card";
import { FloatLabel } from 'primeng/floatlabel';
import { InputMask } from 'primeng/inputmask';
import { InputText } from 'primeng/inputtext';
import { ButtonDirective } from "primeng/button";
import { ProdutoService } from '../produto-service';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-produto-cadastrar',
  imports: [
    Card,
    FloatLabel,
    InputText,
    InputMask,
    ReactiveFormsModule,
    ButtonDirective,
    ToastModule,
    RouterLink
],
  templateUrl: './produto-cadastrar.html',
  styleUrl: './produto-cadastrar.scss'
})
export class ProdutoCadastrar implements OnInit{

  @Input() id!:string;

  formularioProduto!: FormGroup;

  constructor(private readonly formBuilder: FormBuilder,
    private readonly produtoService: ProdutoService,
    private readonly messageService: MessageService,
    private readonly route: Router
  ) {

  }

  ngOnInit(): void {
    this.configurarFormulario();
    if(this.id){
      this.buscarProdutoPorId();
    }
  }

  configurarFormulario() {
    this.formularioProduto = this.formBuilder.group({
      id: [],
      nome: [null,Validators.compose([Validators.required,
        Validators.maxLength(60), Validators.minLength(2)])],
        cpfCnpj:[null, Validators.required]
    });
  }

  salvarProduto() {
    if(this.formularioProduto.invalid){
      console.log('formulario invalido');
      this.messageService.add({ severity: 'error', summary: 'Erro', detail: 'Formulario inválido!' });
    } else {
      if(this.id) {
        this.atualizarProduto();
      } else {
        this.adicionarNovoProduto();
      }
    }

  }

  buscarProdutoPorId() {
    this.produtoService.buscarProdutoPorId(this.id).subscribe({
      next: (produto) => {
        this.formularioProduto.patchValue(produto);
      }, error: (erro) => {
        this.messageService.add({ severity: 'error', summary: 'Erro', detail: 'Erro ao buscar produto!' });
      }
    })
  }

  adicionarNovoProduto(){
    this.produtoService.salvarProduto(this.formularioProduto.value)
    .subscribe({
      next: (_) => {
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Produto Salvo com sucesso!' });
        this.route.navigateByUrl('/produtos/listar');
      },
      error: (erro) => {
        this.messageService.add({ severity: 'error', summary: 'Erro', detail: 'Erro ao salvar produto!' });
      }
    })
  }

  atualizarProduto(){
    this.produtoService.atualizarProduto(this.id, this.formularioProduto.value)
    .subscribe({
      next: (_) => {
        this.route.navigateByUrl('/produtos/listar');
      },
      error: (erro) => {
        this.messageService.add({ severity: 'error', summary: 'Erro', detail: 'Erro ao atualizar produto!' });
      }
    })
  }

}
