
import java.sql.Connection;
import java.sql.DatabaseMetaData;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.sql.ResultSet;
import java.io.Console;

public class JdbcMetadataCheck {

    public static void main(String[] args) {

        String url = "jdbc:mysql://127.0.0.1:3306/task_app";
        String username = "task_user";

        Console console = System.console();

        if (console == null) {
            System.err.println("ターミナルから実行してください。");
            return;
        }

        String password = new String(
            console.readPassword("MySQL Password: ")
        );

        try {
            // JDBCドライバーの確認
            Class.forName("com.mysql.cj.jdbc.Driver");
            System.out.println("JDBCドライバー：正常");

            // データベースへの接続
            try (Connection conn = DriverManager.getConnection(
                    url, username, password)) {

                System.out.println("MySQL接続成功");

                // JDBCメタデータの取得
                DatabaseMetaData metadata = conn.getMetaData();

                System.out.println("=== JDBC Metadata ===");

                System.out.println("DB製品名: "
                    + metadata.getDatabaseProductName());

                System.out.println("DBバージョン: "
                    + metadata.getDatabaseProductVersion());

                System.out.println("ドライバー名: "
                    + metadata.getDriverName());

                System.out.println("ドライバーバージョン: "
                    + metadata.getDriverVersion());

                System.out.println("JDBC URL: "
                    + metadata.getURL());

                System.out.println("接続ユーザー: "
                    + metadata.getUserName());

                System.out.println("=== テーブル一覧 ===");

                try (ResultSet tables = metadata.getTables(
                        conn.getCatalog(), null, "%",
                        new String[]{"TABLE"})) {

                    while (tables.next()) {
                        System.out.println(
                            tables.getString("TABLE_NAME")
                        );
                    }
                }
            }

        } catch (ClassNotFoundException e) {

            System.err.println("JDBCドライバーが見つかりません");
            e.printStackTrace();

        } catch (SQLException e) {

            System.err.println("MySQL接続・取得エラー");
            System.err.println("SQLState: " + e.getSQLState());
            System.err.println("ErrorCode: " + e.getErrorCode());
            System.err.println("Message: " + e.getMessage());

            e.printStackTrace();
        }
    }
}
