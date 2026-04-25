import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios';

function App() {
  const [product, setDataProduct] = useState([]);
  const [search, setSearch] = useState("");
  const [debounceSearch, setDebounceSearch] = useState(""); // state debounce
  const handleSearch = () => {
    setDebounceSearch(search)
  };
  useEffect(() => {
    async function fetData() {
      let response;
      if (debounceSearch === "") {
        response = await axios.get("https://dummyjson.com/products");
      } else {
        response = await axios.get("https://dummyjson.com/products/search", {
          params: {
            q: debounceSearch
          }
        })
      };
      setDataProduct(response.data?.products)
    }
    fetData();
  }, [debounceSearch])
  return (
    <>
      <div className="container">
        <div className="judul">
          <h2>Learn Search for React JS</h2>
        </div>
        <div className="layoutContent">
          <div className="content">
            <input type='text' id='product' name='product' placeholder='Enter Your Product' value={search} onChange={(e) => setSearch(e.target.value)} />
            <button type='button' onClick={handleSearch}>Search</button>
          </div>
        </div>
        <div className="layoutTable">
          {/* Table Content */}
          <table>
            <thead>
              <tr>
                <th>Number</th>
                <th>categoy</th>
                <th>rating</th>
                <th>stok</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {product?.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1 ?? "-"}</td>
                  <td>{item.category ?? "-"}</td>
                  <td>{item.rating ?? "-"}</td>
                  <td>{item.stock ?? "-"}</td>
                  <td>
                    <div className="layoutAction">
                      <button className='btn-update'>Edit</button>
                      <button className='btn-delete'>Delete</button>
                    </div>
                  </td>
                </tr>
              ))
              }
            </tbody>
          </table>
          {/* End Table Content */}
        </div>
      </div>
    </>
  )
}

export default App
