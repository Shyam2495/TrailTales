import { Form, Input, Button, message } from 'antd';
const Career = () => {
  const [form] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();
  const onFinish = (values) => {
    console.log('Success:', values);
    success();
    form.resetFields();
  };
  const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };
  const success = () => {
    messageApi.open({
      type: 'success',
      content: 'Form Submitted Successfully',
    });
  };
  return (
    <section className="career-sec">
      {' '}
      {contextHolder}
      <div className="container">
        <div className="career-heading">
          <h1>Career</h1>
        </div>
        <div className="career-form">
          <Form
            form={form}
            name="basic"
            labelCol={{ span: 8 }}
            wrapperCol={{ span: 16 }}
            style={{ maxWidth: 600 }}
            initialValues={{ remember: true }}
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
          >
            <Form.Item
              label="Firstname"
              name="first-name"
              rules={[
                { required: true, message: 'Please input your firstname!' },
              ]}
            >
              <Input type="text" placeholder="First Name" name="first-name" />
            </Form.Item>
            <Form.Item
              label="last-name"
              name="last-name"
              rules={[
                { required: true, message: 'Please input your lastname!' },
              ]}
            >
              <Input type="text" placeholder="Last Name" name="last-name" />
            </Form.Item>
            <Form.Item
              label="Phone"
              name="phone"
              rules={[{ required: true, message: 'Please input your phone!' }]}
            >
              <Input type="number" placeholder="Phone" name="phone" />
            </Form.Item>
            <Form.Item
              label="Email"
              name="email"
              rules={[
                {
                  type: 'email',
                  message: 'The input is not valid E-mail!',
                },
                {
                  required: true,
                  message: 'Please input your E-mail!',
                },
              ]}
            >
              <Input type="email" placeholder="Email" name="email" />
            </Form.Item>
            <Form.Item
              label="Date Of Birth"
              name="date-of-birth"
              rules={[
                { required: true, message: 'Please input your Date Of Birth!' },
              ]}
            >
              <Input
                type="date"
                placeholder="Date of Birth"
                name="date-of-birth"
              />
            </Form.Item>
            <Form.Item
              label="experience"
              name="experience"
              rules={[
                { required: true, message: 'Please input your experience!' },
              ]}
            >
              <Input type="text" placeholder="Experience" name="experience" />
            </Form.Item>
            <Form.Item
              label="Last Job Title"
              name="last-job-title"
              rules={[
                {
                  required: true,
                  message: 'Please input your Last Job Title!',
                },
              ]}
            >
              <Input
                type="text"
                placeholder="Last Job Title"
                name="last-job-title"
              />
            </Form.Item>
            <Form.Item
              label="Preferred Location"
              name="preferred-location"
              rules={[
                {
                  required: true,
                  message: 'Please input your Preferred Location!',
                },
              ]}
            >
              <Input
                type="text"
                placeholder="Preferred Location"
                name="preferred-location"
              />
            </Form.Item>
            <Form.Item
              label="Portfolio Link"
              name="portfolio-link"
              rules={[
                {
                  required: true,
                  message: 'Please input your Portfolio Link!',
                },
              ]}
            >
              <Input
                type="url"
                placeholder="Portfolio Link / GitHub / LinkedIn"
                name="portfolio-link"
              />
            </Form.Item>
            <Form.Item
              label="Certifications"
              name="certifications"
              rules={[
                {
                  required: true,
                  message: 'Please input your Certifications!',
                },
              ]}
            >
              <Input
                type="text"
                placeholder="Certifications"
                name="certifications"
              />
            </Form.Item>
            <Form.Item label={null}>
              <Button type="primary" htmlType="submit">
                Submit
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </section>
  );
};

export default Career;
