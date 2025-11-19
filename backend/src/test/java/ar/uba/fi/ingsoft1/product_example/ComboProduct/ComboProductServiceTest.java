package ar.uba.fi.ingsoft1.product_example.ComboProduct;

import ar.uba.fi.ingsoft1.product_example.ComboProduct.ComboProductBatchCreateDTO.SingleComboProductDTO;
import ar.uba.fi.ingsoft1.product_example.combo.Combo;
import ar.uba.fi.ingsoft1.product_example.combo.ComboRepository;
import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.products.Product;
import ar.uba.fi.ingsoft1.product_example.products.ProductRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class ComboProductServiceTest {

    private ComboProductRepository comboProductRepository;
    private ProductRepository productRepository;
    private ComboRepository comboRepository;

    private ComboProductService service;

    @BeforeEach
    void setup() {
        comboProductRepository = mock(ComboProductRepository.class);
        productRepository = mock(ProductRepository.class);
        comboRepository = mock(ComboRepository.class);

        service = new ComboProductService(comboProductRepository, productRepository, comboRepository);
    }

@Test
void createComboProduct_savesAndReturnsDTO() {
    Combo combo = new Combo();
    combo.setId(10L);

    Product product = new Product();
    product.setId(20L);

    ComboProduct cp = new ComboProduct();
    ComboProductPK pk = new ComboProductPK(10L, 20L);
    cp.setId(pk);
    cp.setCombo(combo);
    cp.setProduct(product);

    ComboProductCreateDTO dto = new ComboProductCreateDTO(
            5,
            10L,
            20L
    );

    when(comboRepository.getReferenceById(10L)).thenReturn(combo);
    when(productRepository.getReferenceById(20L)).thenReturn(product);

    when(comboProductRepository.save(any())).thenReturn(cp);

    var result = service.createComboProduct(dto);

    assertNotNull(result);
    verify(comboProductRepository).save(any(ComboProduct.class));
}


    @Test
    void getComboProductsByComboId_returnsList() {
        Combo combo = new Combo();
        combo.setId(1L);

        Product product = new Product();
        product.setId(2L);

        ComboProduct cp = new ComboProduct();
        ComboProductPK pk = new ComboProductPK(1L, 2L);
        cp.setId(pk);
        cp.setCombo(combo);
        cp.setProduct(product);
        cp.setQuantity(5);

        when(comboProductRepository.findByCombo_Id(1L))
                .thenReturn(List.of(cp));

        var result = service.getComboProductsByComboId(1L);

        assertThat(result).hasSize(1);
        verify(comboProductRepository).findByCombo_Id(1L);
    }

    @Test
    void getComboProductByIds_foundReturnsDTO() throws Exception {
        Combo combo = new Combo();
        combo.setId(1L);

        Product product = new Product();
        product.setId(2L);

        ComboProduct cp = new ComboProduct();
        ComboProductPK pk = new ComboProductPK(1L, 2L);
        cp.setId(pk);
        cp.setCombo(combo);
        cp.setProduct(product);

        when(comboProductRepository.findById(any()))
                .thenReturn(Optional.of(cp));

        var result = service.getComboProductByIds(1L, 2L);

        assertNotNull(result);
    }

    @Test
    void getComboProductByIds_notFoundThrows() {
        when(comboProductRepository.findById(any()))
                .thenReturn(Optional.empty());

        assertThrows(ItemNotFoundException.class,
                () -> service.getComboProductByIds(1L, 2L));
    }

    @Test
    void updateComboProduct_updatesAndSaves() throws Exception {
        Combo combo = new Combo();
        combo.setId(1L);

        Product product = new Product();
        product.setId(2L);

        ComboProduct cp = new ComboProduct();
        ComboProductPK pk = new ComboProductPK(1L, 2L);
        cp.setId(pk);
        cp.setCombo(combo);
        cp.setProduct(product);

        ComboProductUpdateDTO update = mock(ComboProductUpdateDTO.class);

        when(comboProductRepository.findById(any())).thenReturn(Optional.of(cp));
        when(comboProductRepository.save(any())).thenReturn(cp);

        var result = service.updateComboProduct(1L, 2L, update);

        assertNotNull(result);
        verify(update).applyTo(cp);
        verify(comboProductRepository).save(cp);
    }

    @Test
    void updateComboProduct_notFoundThrows() {
        when(comboProductRepository.findById(any()))
                .thenReturn(Optional.empty());

        assertThrows(ItemNotFoundException.class,
                () -> service.updateComboProduct(1L, 2L, mock(ComboProductUpdateDTO.class)));
    }

    @Test
    void getComboProductsByComboName_returnsList() {
        Combo combo = new Combo();
        combo.setId(1L);
        combo.setName("test");

        Product product = new Product();
        product.setId(2L);

        ComboProduct cp = new ComboProduct();
        ComboProductPK pk = new ComboProductPK(1L, 2L);
        cp.setId(pk);
        cp.setCombo(combo);
        cp.setProduct(product);

        ComboProductSearchDTO search = mock(ComboProductSearchDTO.class);
        when(search.name()).thenReturn(Optional.of("test"));

        when(comboProductRepository.findByCombo_name("test"))
                .thenReturn(List.of(cp));

        var result = service.getComboProductsByComboName(search);

        assertThat(result).hasSize(1);
        verify(comboProductRepository).findByCombo_name("test");
    }

    @Test
    void deleteComboProduct_deletesWhenExists() throws Exception {
        when(comboProductRepository.existsById(any()))
                .thenReturn(true);

        service.deleteComboProduct(1L, 2L);

        verify(comboProductRepository).deleteById(any());
    }

    @Test
    void deleteComboProduct_notExistsThrows() {
        when(comboProductRepository.existsById(any()))
                .thenReturn(false);

        assertThrows(ItemNotFoundException.class,
                () -> service.deleteComboProduct(1L, 2L));

        verify(comboProductRepository, never()).deleteById(any());
    }

    @Test
    void createBatch_savesAllAndReturnsDTOs() {
        Combo combo = new Combo();
        combo.setId(10L);

        Product product = new Product();
        product.setId(20L);

        SingleComboProductDTO item = new SingleComboProductDTO(20L, 3);
        ComboProductBatchCreateDTO dto = new ComboProductBatchCreateDTO(10L, List.of(item));

        ComboProduct cp = new ComboProduct(
                new ComboProductPK(10L, 20L),
                combo,
                product,
                3
        );

        when(comboRepository.getReferenceById(10L)).thenReturn(combo);
        when(productRepository.getReferenceById(20L)).thenReturn(product);
        when(comboProductRepository.saveAll(any())).thenReturn(List.of(cp));

        var result = service.createBatch(dto);

        assertThat(result).hasSize(1);
        verify(comboProductRepository).saveAll(any());
    }
}
