package ma.saifdine.hd.orderservice.repository;

import ma.saifdine.hd.orderservice.entities.ProductItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductItemRepository extends JpaRepository<ProductItem, Long> {
}
