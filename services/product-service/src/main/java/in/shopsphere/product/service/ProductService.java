package in.shopsphere.product.service;

import in.shopsphere.product.entity.Product;
import in.shopsphere.product.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    //get all active products
    public List<Product> getAllProducts() {
        return  productRepository.findByActiveTrue();
    }

    //get products by id
    public Product getProductById(Long id) {
        return productRepository.findById(id)
                .filter(Product::getActive)
                .orElseThrow(() ->
                        new RuntimeException("Product not found with id : " + id));
    }

    //create product
    public Product createProduct(Product product) {
        return productRepository.save(product);
    }

    //update product
    public Product updateProduct(Long id, Product product) {
        Product existingProduct = getProductById(id);

        existingProduct.setName(product.getName());
        existingProduct.setDescription(product.getDescription());
        existingProduct.setCategory(product.getCategory());
        existingProduct.setPrice(product.getPrice());
        existingProduct.setStock(product.getStock());
        existingProduct.setImageUrl(product.getImageUrl());

        return productRepository.save(existingProduct);
    }

    //delete product
    public void deleteProduct(Long id) {
       in.shopsphere.product.entity.Product product = getProductById(id);
       productRepository.delete(product);
    }

    //search product
    public List<Product> searchProduct(String keyword) {
        return productRepository.findByNameContainingIgnoreCase(keyword);
    }

    //get products by category
    public List<Product> getProductsByCategory(String category) {
        return productRepository.findByCategoryIgnoreCase(category);
    }

    //bulk store products
    public List<Product> saveAll(List<Product> products) {
        return productRepository.saveAll(products);
    }

}
