import Layout from "../components/Layout";
import Card from "../components/Card";
import TransactionTable from "../components/TransactionTable";
import TransferForm from "../components/TransferForm";

function Dashboard() {
  return (
    <Layout>
      <h2>Account Overview</h2>

      <div className="cards-container">
        <Card
          title="Total Balance"
          value="1,25,000"
          color="#2563eb"
        />

        <Card
          title="Income"
          value="80,000"
          color="#16a34a"
        />

        <Card
          title="Expense"
          value="35,000"
          color="#dc2626"
        />
      </div>

      <TransactionTable />

      <TransferForm />
    </Layout>
  );
}

export default Dashboard;