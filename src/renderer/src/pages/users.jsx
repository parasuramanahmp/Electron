import React, { useState, useEffect } from 'react'
import UserTable from '../components/UserTable'
import UserForm from '../components/UserForm';
import { Button, message } from 'antd';

import { getUsers, createUser, updateUser, deleteUser } from "../service/userApi"



function Users() {
    const [users, setUsers] = useState([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [editingUser, setEditingUser] = useState(null);

    const fetchUsers = async () => {
        const data = await getUsers();
        setUsers(data);
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleCreate = async (user) => {
        if (editingUser) {
            await updateUser(editingUser.id, user);
        } else {
            await createUser(user);
        }
        fetchUsers();
        setModalVisible(false);
        setEditingUser(null);
    };

    const handleEdit = (user) => {
        setEditingUser(user);
        setModalVisible(true);
    }

    const handleDelete = async (id) => {
        await deleteUser(id);
        message.success('User deleted successfully');
        fetchUsers();
    }
    return (
        <div style={{ padding: 20 }}>
            <Button type="primary" onClick={() => setModalVisible(true)} style={{ marginBottom: 20 }}>
                Add User
            </Button>
            <UserTable users={users} onEdit={handleEdit} onDelete={handleDelete} />
            <UserForm
                open={modalVisible}
                onCreate={handleCreate}
                onCancel={() => { setModalVisible(false); setEditingUser(null); }}
                initialValues={editingUser}
            />
        </div>
    )
}

export default Users