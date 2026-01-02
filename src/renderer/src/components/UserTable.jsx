import React from 'react'
import { Button, Popconfirm, Table } from 'antd';

function UserTable({ users, onEdit, onDelete }) {
    const columns = [
        { title: 'ID', key: 'id', width: 50, render: (text, record, index) => index + 1 },
        { title: 'Name', dataIndex: 'name', key: 'name' },
        { title: 'Email', dataIndex: 'email', key: 'email' },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <>
                    <Button type="link" onClick={() => onEdit(record)}>Edit</Button>
                    <Popconfirm
                        title="Are you sure delete this user?"
                        onConfirm={() => onDelete(record.id)}
                        okText="Yes"
                        cancelText="No"
                    >
                        <Button type="link" danger>Delete</Button>
                    </Popconfirm>
                </>
            )
        }
    ];
    return <Table columns={columns} dataSource={users} rowKey="id" />
}

export default UserTable