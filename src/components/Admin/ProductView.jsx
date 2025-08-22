import React, { useState, useContext } from 'react';
import { mycontext } from '../User/Mycontext';
import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import './productview.css'

export function ProductView() {
    const { product, setProduct } = useContext(mycontext);
    const [editIndex, setEditIndex] = useState(null);
    const [editValue, setEditValue] = useState({});

    function handleEdit(index, value) {
        setEditIndex(index);
        setEditValue(value);
    }

    function handleSaveEdit(index) {
        const editedData = [...product];
        editedData[index] = editValue;
        setProduct(editedData);
        setEditIndex(null);
    }

    function handleCancelEdit() {
        setEditIndex(null);
        setEditValue({});
    }

    function handleDelete(index) {
        if (window.confirm("Are you sure you want to delete this product?")) {
            const deletedData = [...product];
            deletedData.splice(index, 1);
            setProduct(deletedData);
        }
    }

    return (
        <>
            <h2 style={{ textAlign: "center" }}>Gifts</h2><hr />
            <Link to="/admin" style={{ marginLeft: "1rem" }}>
                <Button variant="dark"><i className="fa-solid fa-arrow-left"></i></Button>
            </Link><br /><br />

            <div className="add-product-container">
                <Link to="/admin/addproducts">
                    <Button variant="dark">
                        <i className="fa-solid fa-plus"></i>
                    </Button>
                </Link>
            </div>

            <div className="product-grid">
                {product.map((data, index) => (
                    <div key={data.id} className="product-card">
                        <img src={data.image} className="product-image" alt="Product-image" />
                        <div className="product-info">
                            <h5 className="product-title">{data.name}</h5>
                            <p className="product-category">{data.category}</p>
                            <p className="product-price">₹{data.price}</p>
                        </div>

                        {editIndex === index ? (
                            <div className="edit-form">
                                <label>
                                    Image:
                                    <input
                                        type="text"
                                        value={editValue.image}
                                        onChange={(e) => setEditValue({ ...editValue, image: e.target.value })}
                                    />
                                </label>

                                <label>
                                    Name:
                                    <input
                                        type="text"
                                        value={editValue.name}
                                        onChange={(e) => setEditValue({ ...editValue, name: e.target.value })}
                                    />
                                </label>

                                <label>
                                    Category:
                                    <input
                                        type="text"
                                        value={editValue.category}
                                        onChange={(e) => setEditValue({ ...editValue, category: e.target.value })}
                                    />
                                </label>

                                <label>
                                    Price:
                                    <input
                                        type="number"
                                        value={editValue.price}
                                        onChange={(e) => setEditValue({ ...editValue, price: e.target.value })}
                                    />
                                </label>
                                <div className="edit-buttons">
                                    <Button variant='outline-danger' onClick={handleCancelEdit}><i className="fa-solid fa-xmark"></i></Button>
                                    <Button variant="outline-success" onClick={() => handleSaveEdit(index)}><i className="fa-solid fa-check"></i></Button>
                                </div>
                            </div>
                        ) : (
                            <div className="product-actions">
                                <Button onClick={() => handleEdit(index, data)} variant="outline-secondary"><i className="fa-solid fa-pen-to-square"></i></Button>
                                <Button variant='outline-danger' onClick={() => handleDelete(index)}><i className="fa-solid fa-xmark"></i></Button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </>
    );
}
