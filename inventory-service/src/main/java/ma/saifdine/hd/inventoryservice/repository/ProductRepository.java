package ma.saifdine.hd.inventoryservice.repository;

import ma.saifdine.hd.inventoryservice.entities.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, String> {

}
