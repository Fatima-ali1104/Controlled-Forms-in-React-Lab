import { useState } from 'react';

function Bookshelf(){
    const [books, setBooks] = useState([
  { title: 'Fourth Wing', author: 'Rebecca Yarros' },
  { title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis' },
]);

    const [newBook, setNewBook]= useState({
        title: '',
        author: ''
    })

    const handleInputChange = (event) => {
       const {name, value} = event.target

       setNewBook({...newBook, [name]:value})

    }

    const handleSubmit = (event) => {
        event.preventDefault()

        setBooks([...books, newBook])
        setNewBook({
            title: '',
            author:''
        })

    }

    return(
        <>
        <div className="bookshelfDiv">
        <div className="formDiv">
            <h3>Add a Book</h3>
            
                <form onSubmit={handleSubmit}>
                    <label>Title:</label>
                    <input type='text'
                            name='title'
                            value={newBook.title}
                            onChange={handleInputChange}>
                    </input>

                    <label>Author:</label>
                    <input type='text'
                            name='author'
                            value={newBook.author}
                            onChange={handleInputChange}>

                    </input>

                    <button type='submit'>Add Book</button>

                </form>
        </div>
        </div>
        <div className="bookCardsDiv">
            {books.map((books,index)=>(
                <div className='bookCard' key={index}>
                    <h4>{books.title}</h4>
                    <p>{books.author}</p>
                    </div>
            ))}
        </div>

        </>
    )
}

export default Bookshelf