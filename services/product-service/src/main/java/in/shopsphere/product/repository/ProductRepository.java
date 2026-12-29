package in.shopsphere.product.repository;

import in.shopsphere.product.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    //find all active products
    List<Product> findByActiveTrue();

    //Search product by name
    List<Product> findByNameContainingIgnoreCase(String keyword);

    //Find products by category
    List<Product> findByCategoryIgnoreCase(String category);

    //Find active products by category
    List<Product> findByCategoryIgnoreCaseAndActiveTrue(String category);



}
