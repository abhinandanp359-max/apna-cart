import React from 'react';

class AddItem extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            name: "",
            price: "",
            image: null   // ✅ change to null
        };
    }

    // ✅ handle file upload
    handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            this.setState({ image: imageUrl });
        }
    };

    render() {
        return (
            <div>
                <form className="row mb-5">
                    
                    <div className="mb-3 col-4">
                        <label className="form-label">Name</label>
                        <input
                            type="text"
                            className="form-control"
                            value={this.state.name}
                            onChange={(e) =>
                                this.setState({ name: e.target.value })
                            }
                        />
                    </div>

                    <div className="mb-3 col-4">
                        <label className="form-label">Price</label>
                        <input
                            type="number"
                            className="form-control"
                            value={this.state.price}
                            onChange={(e) =>
                                this.setState({ price: e.target.value })
                            }
                        />
                    </div>

                    {/* ✅ ADD THIS */}
                    <div className="mb-3 col-4">
                        <label className="form-label">Upload Image</label>
                        <input
                            type="file"
                            className="form-control"
                            accept="image/*"
                            onChange={this.handleImageChange}
                        />
                    </div>

                    <button
                        type="button"
                        className="btn btn-primary mb-3 col-2"
                        onClick={() => {
                            this.props.addItem(
                                this.state.name,
                                this.state.price,
                                this.state.image
                            );

                            this.setState({
                                name: "",
                                price: "",
                                image: null   // ✅ reset
                            });
                        }}
                    >
                        Add
                    </button>

                </form>
            </div>
        );
    }
}

export default AddItem;