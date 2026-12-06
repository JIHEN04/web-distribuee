package tn.esprit.apigateway;

import org.springframework.cloud.loadbalancer.annotation.LoadBalancerClient;
import org.springframework.context.annotation.Configuration;
import tn.esprit.apigateway.CandidatLoadBalancerConfig;

// LoadBalancerConfig.java
@Configuration
@LoadBalancerClient(name = "candidat", configuration = CandidatLoadBalancerConfig.class)
public class LoadBalancerConfig { }
