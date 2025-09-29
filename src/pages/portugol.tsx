import { CodeBlock } from "@/components/ui/code-block";


export default function AlgorithymPortugol(){

  const code = `programa {
    funcao inicio() {
      
      real media, n1, n2, n3, n4
  
      escreva("Escreva a N1: ")
      leia(n1)
      escreva("Escreva a N2: ")
      leia(n2)
      escreva("Escreva a N3: ")
      leia(n3)
      escreva("Escreva a N4: ")
      leia(n4)
  
      media = (n1 + n2 + n3 + n4) / 4
  
      escreva("A média das notas é: ", media)
    }
  }`;

  return(
    <>
      <div className='h-screen w-screen flex flex-col items-center justify-center p-3'>
        <h1 className='text-3xl justify-center'>Passo à Passo Algoritmico</h1>
        <br />
        <div className='max-w-3xl mx-auto w-full'>
          <CodeBlock 
            language="java"
            filename="CalcularMedia"
            highlightLines={[]}
            code={code}
          />
        </div>
      </div>
    </>
  );
}