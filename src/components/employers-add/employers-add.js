
import { Component } from 'react'

import './employers-add.css'

class EmployersAdd extends Component {
    constructor(props) {
        super(props);
        this.state = {
            name: '',
            salary: ''
        }
    }

    onName = (e) => {
        this.setState({
            name: e.target.value
        })
    }
    onSalary = (e) => {
        this.setState({
            salary: e.target.value
        })
    }


    onSubmit = (e) => {
        e.preventDefault()
        this.props.onAdd(this.state.name, this.state.salary)
        this.setState({
            name: '',
            salary: ''
        })
    }

    render() {
        return (
            <div className="app-add-form">
                <h3>Добавьте нового сотрудника</h3>
                <form onSubmit={this.onSubmit} className="add-form d-flex">
                    <input onChange={this.onName}
                        type="text"
                        className='form-control new-post-label'
                        placeholder='Как его зовут?'
                        value={this.state.name} />
                    <input onChange={this.onSalary}
                        type="number"
                        className='form-control new-post-label'
                        placeholder='З/П в $'
                        value={this.state.salary} />
                    <button type='submit' className='btn btn-outline-light'>Добавить</button>

                </form>

            </div>
        )

    }

}

export default EmployersAdd