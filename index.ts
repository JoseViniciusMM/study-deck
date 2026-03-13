class Deque<T> {
  private itens: (T | undefined)[];
  private capacidadeMaxima: number;
  private tamanhoAtual: number;
  private inicio: number; 

  constructor(capacidade: number) {
    this.capacidadeMaxima = capacidade;
    this.itens = new Array(capacidade); 
    this.tamanhoAtual = 0;
    this.inicio = 0; 
  }
  // Retorna a quantidade de elementos atualmente armazenados.
  size(): number {
    return this.tamanhoAtual;
  }

  // Indica a capacidade do array interno utilizado pelo deque.
  capacity(): number {
    return this.capacidadeMaxima;
  }

  // 1. Insere um elemento no final do deque. Deve verificar se o deque está cheio antes de inserir.
  addLast(item: T): void {
    if (this.size() === this.capacity()) {
      throw new Error("Erro: O Deque está cheio!");
    }
    
    const posicaoFim = (this.inicio + this.tamanhoAtual) % this.capacidadeMaxima;
    
    this.itens[posicaoFim] = item; 
    this.tamanhoAtual++;           
  }

  // 2. Remove e retorna o elemento do início do deque. Deve verificar se o deque está vazio antes de remover.
  addFirst(item: T): void {
    if (this.size() === this.capacity()) {
      throw new Error("Erro: O Deque está cheio!");
    }

    this.inicio = (this.inicio - 1 + this.capacidadeMaxima) % this.capacidadeMaxima;
    
    this.itens[this.inicio] = item; 
    this.tamanhoAtual++;           
  }
 
  // 3. Remove e retorna o elemento do início do deque. Deve verificar se o deque está vazio antes de remover.
  removeFirst(): T {
    if (this.size() === 0) {
      throw new Error("Erro: O Deque está vazio!");
    }

    const itemRemovido = this.itens[this.inicio] as T;

    this.itens[this.inicio] = undefined;

    this.inicio = (this.inicio + 1) % this.capacidadeMaxima;
    this.tamanhoAtual--;

    return itemRemovido;
  }

  //4.  Remove e retorna o elemento do final do deque. Deve verificar se o deque está vazio antes de remover.
  removeLast(): T {
    if (this.size() === 0) {
      throw new Error("Erro: O Deque está vazio!");
    }

    const posicaoFim = (this.inicio + this.tamanhoAtual - 1) % this.capacidadeMaxima;  
    const itemRemovido = this.itens[posicaoFim] as T;
    this.itens[posicaoFim] = undefined;
    this.tamanhoAtual--; 
    return itemRemovido;
  }

  // 5. Retorna (sem remover) o elemento da início, ou undefined se vazio. 
  peekFirst(): T | undefined {
    if (this.size() === 0) {
      return undefined;
    }
    return this.itens[this.inicio];
  }

  // 6. Retorna (sem remover) o elemento do final, ou undefined se vazio.
  peekLast(): T | undefined {
    if (this.size() === 0) {
      return undefined;
    }
    const posicaoFim = (this.inicio + this.tamanhoAtual - 1) % this.capacidadeMaxima;
    return this.itens[posicaoFim];
  }
}