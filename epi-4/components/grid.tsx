import React from 'react'
import { cn } from "../lib/utils";
export const Grid = () => {
 
    
 
    return (
    <div className = "max-w-5xl py-20 mx-auto border-x border-neutral-200 bg-gray-100 min-h-screen ">
        
        <div className='grid grid-cols-2 divide-x divide-neutral-100'>
                <Card>
                
                        
                            <CardTittle> LLM Models </CardTittle>
                            <CardCotent> Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi harum quam voluptatum tempore repellendus laudantium necessitatibus nemo cupiditate laborum commodi minima vitae accusamus repudiandae reiciendis perspiciatis odio aut, quibusdam itaque!</CardCotent>
            
            
                </Card>
        </div>
    </div>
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
    className : string; 
    children : React.ReactNode})  =>{
    return <h2 className={cn('font-md text-lg tracking-tight', className)}>{children} </h2>
}

const CardCotent = ({children, className} : { 
    className : string; 
    children : React.ReactNode })  =>{
    return <p className={cn("text-base text-neutral-500 ", className)}>{children} </p>
}       