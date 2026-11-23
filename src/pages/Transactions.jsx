import Layout from "../components/Layout";
import TransactionTable from "../components/TransactionTable";

function Transactions() {
  return (
    <Layout>
      <h1>Transactions</h1>

      <TransactionTable />
    </Layout>
  );
}

export default Transactions;