package com.eshop.eshop.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // Servir les images depuis static/images/
        registry.addResourceHandler("/images/**") // Tu dis : “Quand quelqu’un demande une URL commençant par /images/…
                                                  // je veux gérer ça moi-même
                .addResourceLocations("classpath:/static/images/", "file:src/main/resources/static/images/")
                .setCachePeriod(3600); // Cache pour 1 heure

        // Servir les factures PDF depuis static/invoices/
        registry.addResourceHandler("/invoices/**")
                .addResourceLocations("classpath:/static/invoices/", "file:src/main/resources/static/invoices/")
                .setCachePeriod(3600);
    }
}
