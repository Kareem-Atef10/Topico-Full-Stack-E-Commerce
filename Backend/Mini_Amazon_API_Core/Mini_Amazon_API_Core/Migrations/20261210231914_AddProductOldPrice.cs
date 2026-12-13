using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Mini_Amazon_API_Core.Migrations
{
    /// <inheritdoc />
    public partial class AddProductOldPrice : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<decimal>(
                name: "ProductOldPrice",
                table: "Products",
                type: "decimal(18,2)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ProductOldPrice",
                table: "Products");
        }
    }
}
