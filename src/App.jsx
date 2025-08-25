import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

import { Container, ToDoList, Input, Button, ListItem, Trash, Check, Gif } from './styles.js';

function App() {
  //Código JavaScript
  const [list, setList] = useState([]);
  const [tarefa, setTarefa] = useState('')

  function mudeiValor(event) {
    setTarefa(event.target.value)
  }

  function cliqueiNoBotao() {
    if (tarefa) {
      setList([...list, { id: uuidv4(), task: tarefa, finished: false }])
    }
  }

  function finishTask(id) {
    const newList = list.map(item =>
      item.id === id ? { ...item, finished: !item.finished } : item
    );

    setList(newList);
  }


  function deleteTask(id) {
    const newList = list.filter(item => item.id !== id);
    setList(newList);
  }

  //Retorna código HTML
  return (
    <Container>

      <ToDoList>
        <Input onChange={mudeiValor} placeholder="O que tenho que fazer..."></Input>
        <Button onClick={cliqueiNoBotao}>Adicionar</Button>

        <ul>
          {list.length > 0 ? (
            list.map(item => (
              <ListItem isFinished={item.finished} key={item.id}>
                <Check onClick={() => finishTask(item.id)} />
                <li>{item.task}</li>
                <Trash onClick={() => deleteTask(item.id)} />
              </ListItem>
            ))
          ) : (
            <h3>Sua lista de Tarefas está vazia!</h3>
          )
          }
        </ul>
      </ToDoList>
    </Container>
  )
}

export default App
