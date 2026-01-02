import { useEffect } from 'react';
import { Form, Input, Button, Modal } from 'antd'

function UserForm({ initialValues, onCreate, onCancel, open }) {
    const [form] = Form.useForm();

    useEffect(() => {
        if (open) {
            if (initialValues) {
                form.setFieldsValue(initialValues);
            } else {
                form.resetFields();
            }
        }
    }, [initialValues, open, form]);

    return (
        <Modal
            open={open}
            onCancel={onCancel}
            title={initialValues ? 'Update User' : 'Create User'}
            okText={initialValues ? 'Update' : 'Create'}
            onOk={() => {
                form.validateFields().then(values => {
                    form.resetFields();
                    onCreate(values)
                }).catch(error => {
                    console.log(error)
                })
            }}
        >
            <Form form={form} layout="vertical" initialValues={initialValues}>
                <Form.Item
                    name="name"
                    label="Name"
                    rules={[{ required: true, message: 'Please input user name!' }]}
                >
                    <Input />
                </Form.Item>
                <Form.Item
                    name="email"
                    label="Email"
                    rules={[
                        { required: true, message: 'Please input email!' },
                        { type: 'email', message: 'Please enter valid email!' }
                    ]}
                >
                    <Input />
                </Form.Item>
            </Form>
        </Modal>
    )
}

export default UserForm