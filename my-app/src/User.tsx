import React from "react";
import "./User.css";
import { FaEdit, FaTrash, FaPlus, FaSave, FaTimes } from "react-icons/fa";

interface User {
    id: number;
    firstname: string;
    lastname: string;
    bio: string;
    age: number;
    isHappy: boolean;
}

interface UsersState {
    users: User[];
    formData: {
        firstname: string;
        lastname: string;
        bio: string;
        age: string;
        isHappy: boolean;
    };
    editingId: number | null;
}

class Users extends React.Component<{}, UsersState> {
    constructor(props: {}) {
        super(props);
        this.state = {
            users: [
                {
                    id: 1,
                    firstname: 'Bob',
                    lastname: 'Marley',
                    bio: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                    age: 40,
                    isHappy: true
                },
                {
                    id: 2,
                    firstname: 'John',
                    lastname: 'Doe',
                    bio: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                    age: 22,
                    isHappy: false
                }
            ],
            formData: {
                firstname: '',
                lastname: '',
                bio: '',
                age: '',
                isHappy: true
            },
            editingId: null
        }
        
        this.handleInputChange = this.handleInputChange.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
        this.handleDelete = this.handleDelete.bind(this);
        this.handleEdit = this.handleEdit.bind(this);
        this.handleCancelEdit = this.handleCancelEdit.bind(this);
    }

    handleInputChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        const target = e.target;
        const name = target.name;
        const value = target.type === 'checkbox' ? (target as HTMLInputElement).checked : target.value;

        this.setState({
            formData: {
                ...this.state.formData,
                [name]: value
            }
        });
    }

    handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        
        if (!this.state.formData.firstname || !this.state.formData.lastname) {
            return;
        }

        if (this.state.editingId !== null) {
            // Редагування існуючого користувача
            const updatedUsers = this.state.users.map(user => 
                user.id === this.state.editingId
                    ? {
                        ...user,
                        firstname: this.state.formData.firstname,
                        lastname: this.state.formData.lastname,
                        bio: this.state.formData.bio,
                        age: parseInt(this.state.formData.age) || 0,
                        isHappy: this.state.formData.isHappy
                    }
                    : user
            );

            this.setState({
                users: updatedUsers,
                formData: {
                    firstname: '',
                    lastname: '',
                    bio: '',
                    age: '',
                    isHappy: true
                },
                editingId: null
            });
        } else {
            // Додавання нового користувача
            const newUser: User = {
                id: this.state.users.length > 0 
                    ? Math.max(...this.state.users.map(u => u.id)) + 1 
                    : 1,
                firstname: this.state.formData.firstname,
                lastname: this.state.formData.lastname,
                bio: this.state.formData.bio,
                age: parseInt(this.state.formData.age) || 0,
                isHappy: this.state.formData.isHappy
            };

            this.setState({
                users: [...this.state.users, newUser],
                formData: {
                    firstname: '',
                    lastname: '',
                    bio: '',
                    age: '',
                    isHappy: true
                }
            });
        }
    }

    handleDelete(id: number) {
        if (window.confirm('Ви впевнені, що хочете видалити цього користувача?')) {
            this.setState({
                users: this.state.users.filter(user => user.id !== id),
                editingId: this.state.editingId === id ? null : this.state.editingId
            });
        }
    }

    handleEdit(user: User) {
        this.setState({
            formData: {
                firstname: user.firstname,
                lastname: user.lastname,
                bio: user.bio,
                age: user.age.toString(),
                isHappy: user.isHappy
            },
            editingId: user.id
        });
        
        // Прокрутка до форми
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    handleCancelEdit() {
        this.setState({
            formData: {
                firstname: '',
                lastname: '',
                bio: '',
                age: '',
                isHappy: true
            },
            editingId: null
        });
    }

    render() {
        return (
            <div>
                <form className="user-form" onSubmit={this.handleSubmit}>
                    <h2>{this.state.editingId ? 'Редагувати користувача' : 'Додати нового користувача'}</h2>
                    <div className="form-group">
                        <input
                            type="text"
                            name="firstname"
                            placeholder="Ім'я"
                            value={this.state.formData.firstname}
                            onChange={this.handleInputChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <input
                            type="text"
                            name="lastname"
                            placeholder="Прізвище"
                            value={this.state.formData.lastname}
                            onChange={this.handleInputChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <textarea
                            name="bio"
                            placeholder="Біографія"
                            value={this.state.formData.bio}
                            onChange={this.handleInputChange}
                        />
                    </div>
                    <div className="form-group">
                        <input
                            type="number"
                            name="age"
                            placeholder="Вік"
                            value={this.state.formData.age}
                            onChange={this.handleInputChange}
                        />
                    </div>
                    <div className="form-group">
                        <label>
                            <input
                                type="checkbox"
                                name="isHappy"
                                checked={this.state.formData.isHappy}
                                onChange={this.handleInputChange}
                            />
                            Щасливий
                        </label>
                    </div>
                    <div className="form-buttons">
                        <button type="submit" className="submit-btn">
                            {this.state.editingId ? (
                                <>
                                    <FaSave /> Зберегти зміни
                                </>
                            ) : (
                                <>
                                    <FaPlus /> Додати користувача
                                </>
                            )}
                        </button>
                        {this.state.editingId && (
                            <button type="button" className="cancel-btn" onClick={this.handleCancelEdit}>
                                <FaTimes /> Скасувати
                            </button>
                        )}
                    </div>
                </form>

                {this.state.users.length > 0 ? (
                    <div>
                        {this.state.users.map((el: User) => (
                            <div className="user" key={el.id}>
                                <div className="user-content">
                                    <h3>{el.firstname} {el.lastname}</h3>
                                    <p>{el.bio}</p>
                                    <b>{el.isHappy ? 'Щасливий :)' : 'Не дуже :('}</b>
                                </div>
                                <div className="user-actions">
                                    <button 
                                        className="edit-btn" 
                                        onClick={() => this.handleEdit(el)}
                                    >
                                        <FaEdit /> Редагувати
                                    </button>
                                    <button 
                                        className="delete-btn" 
                                        onClick={() => this.handleDelete(el.id)}
                                    >
                                        <FaTrash /> Видалити
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="user">
                        <h3>Користувачів немає</h3>
                    </div>
                )}
            </div>
        )
    }
}

export default Users;