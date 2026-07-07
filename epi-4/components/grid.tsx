import React from 'react'
import { cn } from "../lib/utils";
export const Grid = () => {
 
    
 
    return (
    <div className = "max-w-7xl py-20 mx-auto border-x border-neutral-200 bg-gray-100 min-h-screen ">
        
        <div className='grid grid-cols-2 divide-x divide-neutral-100'>
                <Card>
                    <CardHeader>
                    <CardTittle> LLM Models </CardTittle>
                    </CardHeader>
                    <CardCotent> Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi harum quam voluptatum tempore repellendus laudant!</CardCotent>  
                    <CardSkeleton className='bg-blue-500'>
                    </CardSkeleton>
                </Card>


                <Card>
                    <CardHeader>
                    <CardTittle> LLM Models </CardTittle>
                    </CardHeader>
                    <CardCotent> Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi harum quamlendus laudantium cupiditate laborum </CardCotent>  
                    <CardSkeleton className='bg-green-500'>
                    </CardSkeleton>
                </Card>


              
        </div>
    </div>
  )
}   


const CardSkeleton = ({children , className } : {
    className ?: string; 
    children : React.ReactNode; 
}) =>{
    return (
        <div className= {cn('min-h-40 w-full my-4' ,  className)}> {children} </div>
    )
}

const Card = ({className , children }: {
    className ?: string; 
    children : React.ReactNode;     
}) => {
    return (
        <div className = { cn( 'bg-white p-4' , className)}>{children} </div>
    )
}

const CardTittle = ({children, className } : {
    className ?: string; 
    children : React.ReactNode})  =>{
    return <h2 className={cn('font-md text-lg tracking-tight', className)}>{children} </h2>
}

const CardCotent = ({children, className} : { 
    className ?: string; 
    children : React.ReactNode })  =>{
    return <p className={cn("text-base text-neutral-500 ", className)}>{children} </p>
}      


const CardHeader = ({children , className} : {
    children : React.ReactNode; 
    className ?: string;
}) =>{
    return (
        <div className= { cn('fkex item-center gap-2' , className)}>{children}</div>
    )
}