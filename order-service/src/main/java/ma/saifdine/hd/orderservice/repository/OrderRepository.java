package ma.saifdine.hd.orderservice.repository;

import ma.saifdine.hd.orderservice.entities.Order;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<Order, String> {
}
