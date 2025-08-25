import styled from 'styled-components'

import { FcCheckmark, FcEmptyTrash } from "react-icons/fc";



export const Container = styled.div`
    background: linear-gradient(90deg, #383838 0%, #000000 81.25%);
    width: 100vw;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    `

export const ToDoList = styled.div`
    background: white;
    border-radius: 5px;
    padding: 30px 20px;
    /* width: 541px;
    height: 498px; */

    ul{
        padding: 0;
        margin-top: 60px;
    }

    h3{
        text-align: center;
        background: #E4E4E4;
        border-radius: 5px;
    }
`

export const Input = styled.input`
    height: 40px;
    width: 342px;
    border: 2px solid #D1D3D466;
    border-radius: 5px;
    margin-right: 28px;
`

export const Button = styled.button`
    height: 40px;
    width: 130px;
    background: #8052EC;
    border-radius: 5px;
    border: none;
    cursor: pointer;
    color: white;
    font-weight: 900;
    font-size: 17px;
    line-height: 2.5px;

    &:hover{
        opacity:0.8;
    }

    &:active{
        opacity:0.6;
    }
`

export const ListItem = styled.div`
    background: ${ (props) => (props.isFinished ? '#E8FF8B' : '#E4E4E4')};
    width: 500px;
    box-shadow: 1px 4px 10px 0px #00000033;
    border-radius: 5px;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 30px;
    padding: 0 10px;

    li{
        list-style: none;
    }
`

export const Trash = styled(FcEmptyTrash)`
    cursor:pointer;
`

export const Check = styled(FcCheckmark)`
    cursor:pointer;
`